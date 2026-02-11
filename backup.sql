--
-- PostgreSQL database dump
--

\restrict MnbfqhkfcWtlswcbegkgGd5IKnJN2Mud8AzaxdXM2M7YZJOON3W70a5oMZcYt74

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: admin_user; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.admin_user (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    username character varying(100) NOT NULL,
    password character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.admin_user OWNER TO postgres;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.categories OWNER TO postgres;

--
-- Name: order_items; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.order_items (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    order_id uuid,
    product_id uuid,
    product_name character varying(255),
    price integer,
    quantity integer,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.order_items OWNER TO postgres;

--
-- Name: orders; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.orders (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    user_id uuid,
    total integer NOT NULL,
    shipping_name character varying(255),
    shipping_phone character varying(20),
    shipping_address text,
    order_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    status character varying(50) DEFAULT 'pending'::character varying
);


ALTER TABLE public.orders OWNER TO postgres;

--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name character varying(255) NOT NULL,
    price integer NOT NULL,
    image text,
    description text,
    usage character varying(100),
    brand character varying(100),
    condition character varying(100),
    city character varying(100),
    seller character varying(255),
    address character varying(255),
    phone character varying(20),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    category_id uuid,
    images text[],
    status character varying(50) DEFAULT 'active'::character varying,
    deleted_at timestamp without time zone
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    username character varying(100) NOT NULL,
    password character varying(255) NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    phone character varying(20),
    city character varying(100),
    address text
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Data for Name: admin_user; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.admin_user (id, username, password, created_at) VALUES ('45bd4f37-19b4-4394-9656-8b960eb8d734', 'admin', '123456', '2026-02-10 09:28:00.098386');


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.categories (id, name, created_at) VALUES ('9166966c-efa6-4816-bdda-207359474e82', 'Bàn ghế', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('e24d5506-0fbf-43bd-962a-fc7161a01766', 'Máy tính', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('91bcf472-f7f7-475e-82f2-ad5094aa82eb', 'Đồ điện tử', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('946221ff-8a07-4034-a6b6-18e38dc06e3f', 'Đồ gia dụng', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('b3fa243b-a406-425d-ac47-4d4b5fb5f00e', 'Đồ nhà bếp - ăn uống', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('307d25a9-6c9b-41d7-8341-d865422ba769', 'Thiết bị nhà tắm', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('85f1eed3-13e8-4ded-9164-c9c7f6194710', 'Trang sức', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('e825dcd9-261f-4b2e-816f-a11b2e5c9993', 'Đồng hồ', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('01cc3d9b-5638-4ccd-8058-d9f0a9b0815c', 'Đồ cổ', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('c8f9e865-c82d-4844-abb8-a9ef51226461', 'Khác', '2026-02-04 15:28:42.910292');
INSERT INTO public.categories (id, name, created_at) VALUES ('02827c07-3224-4eee-a3a5-62737296df70', 'Quần áo 56', '2026-02-04 15:28:42.910292');


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.order_items (id, order_id, product_id, product_name, price, quantity, created_at) VALUES ('3e1993e3-872a-417b-b49e-2f95d5915ca0', '41f8ba2b-6b37-43b2-b054-901a5c78b5ef', 'cc7125c5-519d-4c48-8476-e3a206d9a038', 'Áo khoác vintage', 350000, 1, '2026-02-03 16:58:09.2743');


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.orders (id, user_id, total, shipping_name, shipping_phone, shipping_address, order_date, status) VALUES ('41f8ba2b-6b37-43b2-b054-901a5c78b5ef', '7ec2f2fe-6165-49b5-b6ea-aaaeed2115da', 350000, 'User', '0123456789', 'Hanoi', '2026-01-26 05:21:29.392', 'pending');


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('f5ec03b6-18fa-4d92-a18c-fe245ffe0b97', 'Tai nghe Sony WH-1000XM4', 3500000, '/assets/item_4_1770623198957.png', 'Tai nghe chống ồn đỉnh cao', '1 năm', 'Sony', 'Còn mới', 'Malaysia', 'Hoàng E', 'Cần Thơ', '0999 888 777', '2026-02-03 16:58:09.2743', '91bcf472-f7f7-475e-82f2-ad5094aa82eb', '{/assets/item_4_1770623198957.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('31155a72-5765-4804-9199-945fb4c2cab8', 'Loa Bluetooth JBL', 900000, '/assets/item_402_1770623200093.png', 'Loa JBL Flip 5 âm thanh sống động', '2 năm', 'JBL', 'Xước nhẹ', 'Trung Quốc', 'Vũ F', 'Hà Nội', '0911 222 333', '2026-02-03 16:58:09.2743', '91bcf472-f7f7-475e-82f2-ad5094aa82eb', '{/assets/item_402_1770623200093.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('ad74d016-b4a0-4c71-a996-b7210d2fe591', 'Máy hút bụi cầm tay', 800000, '/assets/item_501_1770623200997.png', 'Máy hút bụi Xiaomi lực hút mạnh', 'Dưới 1 năm', 'Xiaomi', 'Như mới', 'Trung Quốc', 'Ngô G', 'HCM', '0933 444 555', '2026-02-03 16:58:09.2743', '946221ff-8a07-4034-a6b6-18e38dc06e3f', '{/assets/item_501_1770623200997.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('5f9b949a-2655-49ff-ad13-7818cbbbbc0b', 'Quạt cây Panasonic', 500000, '/assets/item_502_1770623202129.png', 'Quạt chạy êm, gió mạnh', '3 năm', 'Panasonic', 'Cũ', 'Việt Nam', 'Trịnh H', 'Huế', '0944 555 666', '2026-02-03 16:58:09.2743', '946221ff-8a07-4034-a6b6-18e38dc06e3f', '{/assets/item_502_1770623202129.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('aa4787a9-3c26-494d-92ca-53c1e05e7a09', 'Bộ nồi Sunhouse', 400000, '/assets/item_601_1770623203020.png', 'Bộ 3 nồi inox 3 đáy', 'Dưới 1 năm', 'Sunhouse', 'Mới 100%', 'Việt Nam', 'Lý I', 'Nghệ An', '0955 666 777', '2026-02-03 16:58:09.2743', 'b3fa243b-a406-425d-ac47-4d4b5fb5f00e', '{/assets/item_601_1770623203020.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('43316e46-6fb0-4839-a02d-914b9730a54a', 'Laptop Dell XPS', 15000000, '/assets/item_3_1770623197831.png', 'Laptop Dell XPS 13 inch, core i7', '1 năm', 'Dell', 'Còn mới', 'Mỹ', 'Lê C', 'Đà Nẵng', '0905 123 456', '2026-02-03 16:58:09.2743', 'e24d5506-0fbf-43bd-962a-fc7161a01766', '{/assets/item_3_1770623197831.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('ee1da1d4-dae1-44c6-b9fa-4e9b66a60e25', 'Máy xay sinh tố', 300000, '/assets/item_602_1770623204013.png', 'Máy xay Philips gọn nhẹ', '1 năm', 'Philips', 'Tốt', 'Hà Lan', 'Bùi K', 'Hà Nội', '0966 777 888', '2026-02-03 16:58:09.2743', 'b3fa243b-a406-425d-ac47-4d4b5fb5f00e', '{/assets/item_602_1770623204013.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('9bc77f2b-3b08-4d2d-8c80-9c56d0c70184', 'Quần Jean Levis', 500000, '/assets/item_102_1770623196842.png', 'Quần Jean nam size 32, màu xanh đậm', 'Dưới 1 năm', 'Levis', 'Còn mới', 'Mỹ', 'Trần B', 'HCM', '0909 000 111', '2026-02-03 16:58:09.2743', '02827c07-3224-4eee-a3a5-62737296df70', '{/assets/item_102_1770623196842.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('41c912e5-9a15-43a8-af75-0656f7505ae3', 'Máy pha cà phê', 1200000, '/assets/no-image.png', 'Máy pha cà phê cũ, dùng tốt', NULL, NULL, NULL, NULL, 'User', NULL, NULL, '2026-02-03 16:58:09.2743', '946221ff-8a07-4034-a6b6-18e38dc06e3f', '{/assets/no-image.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('cc7125c5-519d-4c48-8476-e3a206d9a038', 'Áo khoác vintage', 350000, '/assets/item_1_1770623196500.png', 'Áo khoác vintage tình trạng 96%', '2 năm', 'Uniqlo', 'Đã hao tổn nhẹ', 'Nhật Bản', 'Nguyễn Văn A', 'Hà Nội', '0912 345 678', '2026-02-03 16:58:09.2743', '02827c07-3224-4eee-a3a5-62737296df70', '{/assets/item_1_1770623196500.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('779c5964-4d23-4709-b98d-2769525f97c4', 'MacBook Air M1', 18000000, '/assets/item_302_1770623198912.png', 'MacBook Air M1 2020, ram 8gb, ssd 256gb', '2 năm', 'Apple', 'Tốt', 'Mỹ', 'Phạm D', 'Hải Phòng', '0321 654 987', '2026-02-03 16:58:09.2743', 'e24d5506-0fbf-43bd-962a-fc7161a01766', '{/assets/item_302_1770623198912.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('46334475-5d39-4e28-b66a-ca9f5d12e0bb', 'Apple Watch Series 5', 3500000, '/assets/item_902_1770623207490.png', 'Apple Watch bản thép, dây milanese', '3 năm', 'Apple', 'Cũ', 'Mỹ', 'Đặng Q', 'Hà Nội', '0945 666 777', '2026-02-03 16:58:09.2743', 'e825dcd9-261f-4b2e-816f-a11b2e5c9993', '{/assets/item_902_1770623207490.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('2073ae4a-d6a0-48ec-bb1a-b787e6a1903e', 'Test assets', 1000, '/assets/product_1770623270111_560.jpeg', 'aaaaaa', '1 năm', 'Uniqlo', 'Đã hao tổn nhẹ', 'Hà Nội', 'Khách Test', 'Số 30 đường Nguyễn Văn A, Quận 1', '0918322895', '2026-02-09 14:47:50.11801', 'e825dcd9-261f-4b2e-816f-a11b2e5c9993', '{/assets/product_1770623270111_560.jpeg}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('8cdd603d-71b0-49c3-b632-9d10adb73f03', 'Test Product Empty City', 100000, '/assets/no-image.png', 'Test description', '1 năm', 'Test Brand', 'Còn mới', '', 'Test User', '', '', '2026-02-04 16:45:16.665511', '9166966c-efa6-4816-bdda-207359474e82', '{/assets/no-image.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('5c95bd5a-b696-4498-8a4f-68e192e3e901', 'aaaaaaa', 1000, '/assets/no-image.png', 'aaaaaaaaa', '9 năm', 'aaaa', 'Đồ cổ', 'Hà Nội', 'Khách Test', 'Số 30 đường Nguyễn Văn A, Quận 1', '0918322895', '2026-02-04 17:05:00.159704', '307d25a9-6c9b-41d7-8341-d865422ba769', '{/assets/no-image.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('3b5c4c98-3000-48fc-a950-bef7655f429d', 'bbbbbb', 1000, '/assets/no-image.png', 'aaaaaa', '2 năm', 'aaaa', 'Còn mới', '', 'Khách Test', '', '', '2026-02-04 16:46:18.719911', '01cc3d9b-5638-4ccd-8058-d9f0a9b0815c', '{/assets/no-image.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('6a95a0f9-cd2b-45b1-b5f2-057d9c82c9e6', 'Sách Harry Potter', 150000, '/assets/item_1101_1770623209246.png', 'Trọn bộ 7 cuốn bìa mềm', 'Đã đọc 1 lần', 'NXB Trẻ', 'Mới', 'Việt Nam', 'Phan T', 'HCM', '0978 999 000', '2026-02-03 16:58:09.2743', 'c8f9e865-c82d-4844-abb8-a9ef51226461', '{/assets/item_1101_1770623209246.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('87465a1a-ca0b-4509-a3fb-03e7e8813d34', 'Đàn Guitar Acoustic', 1200000, '/assets/item_1102_1770623209285.png', 'Đàn gỗ thông, âm vang', '1 năm', 'Ba Đờn', 'Tốt', 'Việt Nam', 'Vương U', 'Hà Nội', '0989 000 111', '2026-02-03 16:58:09.2743', 'c8f9e865-c82d-4844-abb8-a9ef51226461', '{/assets/item_1102_1770623209285.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('ad108195-8cc4-4761-87ef-fd4d6e0b4cb5', 'Bình gốm Chu Đậu', 2500000, '/assets/item_1001_1770623207833.png', 'Bình gốm vẽ tay hoa sen', '10 năm', 'Gốm Chu Đậu', 'Nguyên vẹn', 'Việt Nam', 'Bùi R', 'Hải Dương', '0956 777 888', '2026-02-03 16:58:09.2743', '01cc3d9b-5638-4ccd-8058-d9f0a9b0815c', '{/assets/item_1001_1770623207833.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('d027a8c6-fad9-4447-a8cb-94405d7848f1', 'Tiền xu cổ', 500000, '/assets/item_1002_1770623209209.png', 'Bộ sưu tập tiền xu thời bao cấp', 'N/A', 'N/A', 'Cũ', 'Việt Nam', 'Lương S', 'Nam Định', '0967 888 999', '2026-02-03 16:58:09.2743', '01cc3d9b-5638-4ccd-8058-d9f0a9b0815c', '{/assets/item_1002_1770623209209.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('094cbc56-c54e-4e59-946a-c48968418500', 'Test Product', 100000, '/assets/no-image.png', 'Test description', '1 năm', 'Test Brand', 'Còn mới', 'Hồ Chí Minh', 'Test User', '123 Test St', '0123456789', '2026-02-04 16:43:58.971951', '9166966c-efa6-4816-bdda-207359474e82', '{/assets/no-image.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('16471dc7-0049-455e-9fb0-b12a2d8da79b', 'Vòi sen tăng áp', 150000, '/assets/item_701_1770623204950.png', 'Vòi sen lọc nước, tăng áp lực nước', 'Dưới 1 năm', 'No Brand', 'Mới', 'Trung Quốc', 'Đỗ L', 'HCM', '0977 888 999', '2026-02-03 16:58:09.2743', '307d25a9-6c9b-41d7-8341-d865422ba769', '{/assets/item_701_1770623204950.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('f50ec41d-6719-44a9-a189-07f43b86e13a', 'Gương phòng tắm', 200000, '/assets/item_702_1770623205242.png', 'Gương tròn dây da sang trọng', '1 năm', 'Decor', 'Tốt', 'Việt Nam', 'Hồ M', 'Đà Nẵng', '0988 999 000', '2026-02-03 16:58:09.2743', '307d25a9-6c9b-41d7-8341-d865422ba769', '{/assets/item_702_1770623205242.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('5f073dcd-d1ef-4ef5-b815-5b881f3d29bc', 'Dây chuyền bạc', 450000, '/assets/item_801_1770623205333.png', 'Dây chuyền bạc 925 mặt cỏ 4 lá', '1 tháng', 'PNJ', 'Như mới', 'Việt Nam', 'Dương N', 'Hà Nội', '0912 333 444', '2026-02-03 16:58:09.2743', '85f1eed3-13e8-4ded-9164-c9c7f6194710', '{/assets/item_801_1770623205333.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('f5802a6f-2521-4403-966f-1c558af41a0a', 'Nhẫn đôi', 300000, '/assets/item_802_1770623206359.png', 'Nhẫn đôi titan không gỉ', 'Mới', 'Local Brand', 'Mới 100%', 'Việt Nam', 'Mai O', 'HCM', '0923 444 555', '2026-02-03 16:58:09.2743', '85f1eed3-13e8-4ded-9164-c9c7f6194710', '{/assets/item_802_1770623206359.png}', 'active', NULL);
INSERT INTO public.products (id, name, price, image, description, usage, brand, condition, city, seller, address, phone, created_at, category_id, images, status, deleted_at) VALUES ('b363a5b1-1cc8-42f5-914b-905d8754853e', 'Đồng hồ Casio', 700000, '/assets/item_901_1770623206398.png', 'Casio điện tử cổ điển, pin 10 năm', '2 năm', 'Casio', 'Xước dăm', 'Nhật Bản', 'Cao P', 'Cần Thơ', '0934 555 666', '2026-02-03 16:58:09.2743', 'e825dcd9-261f-4b2e-816f-a11b2e5c9993', '{/assets/item_901_1770623206398.png}', 'active', NULL);


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.users (id, username, password, name, created_at, phone, city, address) VALUES ('7ec2f2fe-6165-49b5-b6ea-aaaeed2115da', 'User', '123456', 'Khách Test', '2026-02-03 16:58:09.2743', '0918322895', 'Hà Nội', 'Số 30 đường Nguyễn Văn A, Quận 1');
INSERT INTO public.users (id, username, password, name, created_at, phone, city, address) VALUES ('4550d815-3a73-441b-873d-90dcf85479ea', 'TestUser', '123456', 'TestUser', '2026-02-03 16:58:09.2743', '0909692984', 'Hà Nội', 'Số 10 đường Nguyễn Văn A, Quận 1');
INSERT INTO public.users (id, username, password, name, created_at, phone, city, address) VALUES ('7e2df97a-6e72-40ee-9466-d77e4b35ee91', 'User1', 'password1', 'User1', '2026-02-03 16:58:09.2743', '0936085302', 'Hà Nội', 'Số 86 đường Nguyễn Văn A, Quận 1');
INSERT INTO public.users (id, username, password, name, created_at, phone, city, address) VALUES ('80ac3b3c-082f-4eeb-865a-31fb75ae08ac', 'User_New', '123456', 'User_New', '2026-02-03 16:58:09.2743', '0974623933', 'Hồ Chí Minh', 'Số 24 đường Nguyễn Văn A, Quận 1');
INSERT INTO public.users (id, username, password, name, created_at, phone, city, address) VALUES ('3182ed81-ab2b-4f43-a119-6ef2741845fe', 'User2', '123456', 'User2', '2026-02-03 16:58:09.2743', '0950209178', 'Hà Nội', 'Số 28 đường Nguyễn Văn A, Quận 1');


--
-- Name: admin_user admin_user_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admin_user
    ADD CONSTRAINT admin_user_pkey PRIMARY KEY (id);


--
-- Name: admin_user admin_user_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admin_user
    ADD CONSTRAINT admin_user_username_key UNIQUE (username);


--
-- Name: categories categories_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_name_key UNIQUE (name);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: order_items order_items_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_pkey PRIMARY KEY (id);


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_key UNIQUE (username);


--
-- Name: idx_order_items_order_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_order_items_order_id ON public.order_items USING btree (order_id);


--
-- Name: idx_orders_user_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_orders_user_id ON public.orders USING btree (user_id);


--
-- Name: products fk_category; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT fk_category FOREIGN KEY (category_id) REFERENCES public.categories(id);


--
-- Name: order_items order_items_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE;


--
-- Name: order_items order_items_product_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id);


--
-- Name: orders orders_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- PostgreSQL database dump complete
--

\unrestrict MnbfqhkfcWtlswcbegkgGd5IKnJN2Mud8AzaxdXM2M7YZJOON3W70a5oMZcYt74

