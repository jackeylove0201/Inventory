-- Bảng lưu thông tin chung của Phiếu nhập kho
CREATE TABLE phieu_nhap (
    id SERIAL PRIMARY KEY,
    don_vi VARCHAR(255),
    bo_phan VARCHAR(255),
    ngay_lap DATE NOT NULL,
    so_phieu VARCHAR(50) UNIQUE NOT NULL,
    no_tk VARCHAR(50),
    co_tk VARCHAR(50),
    nguoi_giao VARCHAR(255),
    so_chung_tu VARCHAR(100),
    ngay_chung_tu DATE,
    kho_nhap VARCHAR(255),
    dia_diem VARCHAR(255),
    tong_tien_chu TEXT
);

-- Bảng lưu chi tiết các vật tư trong phiếu
CREATE TABLE chi_tiet_phieu (
    id SERIAL PRIMARY KEY,
    phieu_nhap_id INT REFERENCES phieu_nhap(id) ON DELETE CASCADE,
    ten_vat_tu VARCHAR(255) NOT NULL,
    ma_so VARCHAR(50),
    don_vi_tinh VARCHAR(50),
    sl_chung_tu NUMERIC(15, 2),
    sl_thuc_nhap NUMERIC(15, 2),
    don_gia NUMERIC(15, 2),
    thanh_tien NUMERIC(15, 2)
);