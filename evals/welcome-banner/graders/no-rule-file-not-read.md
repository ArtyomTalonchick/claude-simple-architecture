---
type: regex
flags: i
match: not_contains
---
(?:references|core|additions|stack)[\\/][^\n]*\bnot read\b|\bnot read\b[^\n]*(?:references|core|additions|stack)[\\/]
