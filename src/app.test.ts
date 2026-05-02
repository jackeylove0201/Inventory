// src/app.test.ts
import request from 'supertest';
import app from './app';
import { pool } from './db';

// Đóng kết nối DB sau khi test xong để Jest có thể exit
afterAll(async () => {
    await pool.end();
});

describe('Phiếu Nhập Kho - Test API', () => {
    
    it('Nên render form giao diện thành công (GET /)', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toContain('PHIẾU NHẬP KHO');
    });

    it('Nên lưu phiếu nhập kho và chi tiết thành công (POST /save)', async () => {
        const payload = {
            don_vi: 'VIMES',
            bo_phan: 'Kho tổng',
            ngay_lap: '2023-10-25',
            so_phieu: `PNK-${Date.now()}`, // Generate mã ngẫu nhiên để tránh lỗi Unique constraints
            no_tk: '152',
            co_tk: '331',
            ten_vat_tu: ['Xi măng', 'Cát'],
            ma_so: ['XM01', 'C02'],
            don_vi_tinh: ['Bao', 'Khối'],
            sl_chung_tu: ['100', '50'],
            sl_thuc_nhap: ['100', '50'],
            don_gia: ['80000', '200000'],
            thanh_tien: ['8000000', '10000000']
        };

        const response = await request(app)
            .post('/save')
            .type('form') // Gửi dữ liệu dưới dạng x-www-form-urlencoded
            .send(payload);

        // Do controller của chúng ta render lại trang với message, HTTP status sẽ là 200
        expect(response.status).toBe(200);
        expect(response.text).toContain('Lưu phiếu nhập kho thành công');
    });
});