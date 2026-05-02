// src/app.ts
import express, { Request, Response } from 'express';
import path from 'path';
import { pool } from './db';

const app = express();


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get('/', (req: Request, res: Response) => {
    res.render('index', { message: null });
});


app.post('/save', async (req: Request, res: Response) => {
    const data = req.body;
    const client = await pool.connect();

    try {
        // Bắt đầu Transaction (Đảm bảo lưu phiếu và chi tiết phải thành công cùng lúc)
        await client.query('BEGIN');

        // 1. Insert vào bảng phieu_nhap
        const insertPhieuQuery = `
            INSERT INTO phieu_nhap 
            (don_vi, bo_phan, ngay_lap, so_phieu, no_tk, co_tk, nguoi_giao, so_chung_tu, kho_nhap, dia_diem, tong_tien_chu)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id
        `;
        const phieuValues = [
            data.don_vi, data.bo_phan, data.ngay_lap, data.so_phieu, data.no_tk, data.co_tk,
            data.nguoi_giao, data.so_chung_tu, data.kho_nhap, data.dia_diem, data.tong_tien_chu
        ];
        const phieuResult = await client.query(insertPhieuQuery, phieuValues);
        const phieuId = phieuResult.rows[0].id;

        // 2. Insert vào bảng chi_tiet_phieu (xử lý mảng dữ liệu từ form)
        const insertChiTietQuery = `
            INSERT INTO chi_tiet_phieu 
            (phieu_nhap_id, ten_vat_tu, ma_so, don_vi_tinh, sl_chung_tu, sl_thuc_nhap, don_gia, thanh_tien)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `;

        // Đảm bảo chi tiết luôn là mảng để lặp (trường hợp form chỉ submit 1 dòng)
        const ten_vat_tu = Array.isArray(data.ten_vat_tu) ? data.ten_vat_tu : [data.ten_vat_tu];
        
        for (let i = 0; i < ten_vat_tu.length; i++) {
            if(ten_vat_tu[i]) { // Chỉ insert nếu có tên vật tư
                const ma_so = Array.isArray(data.ma_so) ? data.ma_so[i] : data.ma_so;
                const dvt = Array.isArray(data.don_vi_tinh) ? data.don_vi_tinh[i] : data.don_vi_tinh;
                const sl_ct = Array.isArray(data.sl_chung_tu) ? data.sl_chung_tu[i] : data.sl_chung_tu;
                const sl_tn = Array.isArray(data.sl_thuc_nhap) ? data.sl_thuc_nhap[i] : data.sl_thuc_nhap;
                const don_gia = Array.isArray(data.don_gia) ? data.don_gia[i] : data.don_gia;
                const thanh_tien = Array.isArray(data.thanh_tien) ? data.thanh_tien[i] : data.thanh_tien;

                await client.query(insertChiTietQuery, [phieuId, ten_vat_tu[i], ma_so, dvt, sl_ct, sl_tn, don_gia, thanh_tien]);
            }
        }

        // Hoàn tất Transaction
        await client.query('COMMIT');
        res.render('index', { message: 'Lưu phiếu nhập kho thành công!' });

    } catch (error) {
        // Nếu có lỗi ở bất kỳ bước nào, rollback lại toàn bộ
        await client.query('ROLLBACK');
        console.error("Lỗi khi lưu DB:", error);
        res.render('index', { message: 'Có lỗi xảy ra khi lưu dữ liệu!' });
    } finally {
        client.release();
    }
});

export default app;