-- Las historias pasan a su propio rango (100001 en adelante) para no chocar con los números del feed.
-- La tabla exige número único por cliente; el orden entre historias se conserva, así que H01, H02… no cambian.
UPDATE posts SET number = number + 100000 WHERE kind = 'historia' AND number < 100000;
