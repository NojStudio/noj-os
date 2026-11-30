-- P7 y P9 de Garda: material final de Drive (P7- carrusel, P9 - Carrusel), nov 30 2026.
-- P7: reemplaza las 4 imagenes de muestra; las 2 subidas desde el OS quedan al final.
DELETE FROM post_media WHERE id IN ('sm_p07_0','sm_p07_1','sm_p07_2','sm_p07_3');
INSERT OR IGNORE INTO post_media (id, post_id, r2_key, mime, position, is_cover) VALUES
 ('dic_p07_1','p07','seed/garda/p07_dic_01.jpg','image/jpeg',0,1),
 ('dic_p07_2','p07','seed/garda/p07_dic_02.jpg','image/jpeg',1,0),
 ('dic_p07_3','p07','seed/garda/p07_dic_03.jpg','image/jpeg',2,0),
 ('dic_p07_4','p07','seed/garda/p07_dic_04.jpg','image/jpeg',3,0);
UPDATE post_media SET is_cover = 0 WHERE post_id = 'p07' AND id NOT LIKE 'dic_%';
-- P9: pasa de foto sola a carrusel de 4.
DELETE FROM post_media WHERE id = 'sm_p09_0';
INSERT OR IGNORE INTO post_media (id, post_id, r2_key, mime, position, is_cover) VALUES
 ('dic_p09_1','p09','seed/garda/p09_dic_01.jpg','image/jpeg',0,1),
 ('dic_p09_2','p09','seed/garda/p09_dic_02.jpg','image/jpeg',1,0),
 ('dic_p09_3','p09','seed/garda/p09_dic_03.jpg','image/jpeg',2,0),
 ('dic_p09_4','p09','seed/garda/p09_dic_04.jpg','image/jpeg',3,0);
UPDATE posts SET kind = 'carr', updated_at = datetime('now') WHERE id = 'p09';
UPDATE posts SET updated_at = datetime('now') WHERE id = 'p07';
