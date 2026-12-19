-- Greetingz anonymous usage counter. Run once in the D1 console.
CREATE TABLE IF NOT EXISTS daily (
  day      TEXT NOT NULL,      -- UTC date, YYYY-MM-DD
  occasion TEXT NOT NULL,      -- christmas, birthday, thankyou, newyear, cny, anniversary
  kind     TEXT NOT NULL,      -- png-cover, png-inner, png-spread, share, video
  lang     TEXT NOT NULL,      -- zh or en
  n        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, occasion, kind, lang)
);
