SELECT
    s.id AS `Master Menu Item ID`,
    JSON_UNQUOTE(JSON_EXTRACT(st.title, '$.en')) AS `Master Menu Name`,

    c.id AS `Category ID`,
    JSON_UNQUOTE(JSON_EXTRACT(ct.title, '$.en')) AS `Category Name`,

    br.id    AS `Branch ID`,
    br.title AS `Branch Name`,

    b.id     AS `Brand ID`,
    b.title  AS `Brand Name`,

    i.id AS menu_id,
    JSON_UNQUOTE(JSON_EXTRACT(t.title, '$.en')) AS item_title_en,
	
	REPLACE(
        REPLACE(JSON_UNQUOTE(JSON_EXTRACT(t.description, '$.en')), '"', ''),
        '\"', '"'
    ) AS 'Menu description',

    CAST(JSON_EXTRACT(p.value, '$."1".IDR.price')  AS UNSIGNED) AS klikit_price_idr,
    CAST(JSON_EXTRACT(p.value, '$."6".IDR.price')  AS UNSIGNED) AS grabfood_price_idr,
    CAST(JSON_EXTRACT(p.value, '$."9".IDR.price')  AS UNSIGNED) AS gofood_price_idr,
    CAST(JSON_EXTRACT(p.value, '$."11".IDR.price') AS UNSIGNED) AS shopeefood_price_idr

FROM menu.items i

JOIN menu.translations t 
  ON i.translation_id = t.id
 AND t.deleted_at IS NULL

JOIN menu.prices p 
  ON i.price_id = p.id
 AND p.deleted_at IS NULL

LEFT JOIN menu.category_items ci 
  ON i.id = ci.item_id

LEFT JOIN menu.categories c 
  ON ci.category_id = c.id
 AND c.deleted_at IS NULL

LEFT JOIN menu.translations ct 
  ON c.translation_id = ct.id
 AND ct.deleted_at IS NULL

LEFT JOIN menu.section_categories cs 
  ON c.id = cs.category_id

LEFT JOIN menu.sections s 
  ON cs.section_id = s.id
 AND s.deleted_at IS NULL

LEFT JOIN menu.translations st 
  ON s.translation_id = st.id
 AND st.deleted_at IS NULL

LEFT JOIN core.branches br 
  ON br.business_id = i.business_id
 AND br.deleted_at IS NULL

LEFT JOIN core.brands b
  ON b.business_id = i.business_id
 AND b.deleted_at IS NULL
 AND ({{brand_id}} IS NULL OR b.id = {{brand_id}})

WHERE i.business_id = {{business_id}}
  -- Validate that brand_id (if provided) belongs to this business_id
  AND ({{brand_id}} IS NULL OR EXISTS (
    SELECT 1 FROM core.brands b_check
    WHERE b_check.id = {{brand_id}}
    AND b_check.business_id = {{business_id}}
    AND b_check.deleted_at IS NULL
  ))
  AND i.deleted_at IS NULL;
