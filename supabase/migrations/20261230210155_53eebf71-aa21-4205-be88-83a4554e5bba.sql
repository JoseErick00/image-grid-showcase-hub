CREATE OR REPLACE FUNCTION public.increment_product_metric(
  _product_id uuid,
  _field text,
  _increment integer DEFAULT 1
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF _field NOT IN ('like_count', 'share_count', 'click_count') THEN
    RAISE EXCEPTION 'Invalid metric field: %', _field;
  END IF;
  IF _increment < -1 OR _increment > 10 THEN
    RAISE EXCEPTION 'Invalid increment value';
  END IF;

  UPDATE public.products
  SET like_count  = CASE WHEN _field = 'like_count'  THEN COALESCE(like_count, 0)  + _increment ELSE like_count  END,
      share_count = CASE WHEN _field = 'share_count' THEN COALESCE(share_count, 0) + _increment ELSE share_count END,
      click_count = CASE WHEN _field = 'click_count' THEN COALESCE(click_count, 0) + _increment ELSE click_count END,
      updated_at = now()
  WHERE id = _product_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.increment_banner_metric(
  _banner_id uuid,
  _field text,
  _increment integer DEFAULT 1
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF _field NOT IN ('like_count', 'share_count', 'click_count') THEN
    RAISE EXCEPTION 'Invalid metric field: %', _field;
  END IF;
  IF _increment < -1 OR _increment > 10 THEN
    RAISE EXCEPTION 'Invalid increment value';
  END IF;

  UPDATE public.promo_banners
  SET like_count  = CASE WHEN _field = 'like_count'  THEN COALESCE(like_count, 0)  + _increment ELSE like_count  END,
      share_count = CASE WHEN _field = 'share_count' THEN COALESCE(share_count, 0) + _increment ELSE share_count END,
      click_count = CASE WHEN _field = 'click_count' THEN COALESCE(click_count, 0) + _increment ELSE click_count END,
      updated_at = now()
  WHERE id = _banner_id;
END;
$$;