# 半嬌面舊站轉址

Cloudflare Worker 將 `ambivalent.emtech.cc` 的所有路徑導向 [半嬌面作品頁](https://miaomiaoart.co/works/projects/the-ambivalent-facade)。轉址使用固定網址，省略舊站路徑和查詢參數。GET 和 HEAD 回傳永久轉址 301，其餘方法回傳 303，讓用戶端以 GET 或 HEAD 開啟作品頁。

這個 Worker 使用 `ambivalent.emtech.cc/*` 路由。該網域的 Cloudflare DNS 為啟用代理的 A 記錄，指向保留位址 `192.0.2.0`。

登入有 `emtech.cc` 路由權限的 Cloudflare 帳號後可重新部署。

```sh
npx wrangler deploy
```
