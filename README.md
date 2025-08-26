# Vue 3 + Vite

Этот шаблон поможет вам начать разработку на Vue 3 с Vite. В шаблоне используются SFC с `<script setup>`; см. [документацию по script setup](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup), чтобы узнать больше.

Подробнее о поддержке IDE для Vue — в разделе [Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).


## Запуск и тестирование (Windows)

```powershell
# 1) Проверка версий
node -v   # рекомендуются v18+ (или v20+)
npm -v

# 2) Установка зависимостей (детерминированно)
cd D:\Python\todo_front
npm ci    # если возникнут ошибки, используйте: npm install

# 3) Запуск dev-сервера (HMR)
npm run dev
# Откройте: http://localhost:5173
# Если порт занят:
# npm run dev -- --port 5174

# 4) Сборка продакшн-бандла
npm run build
# Вывод: ./dist

# 5) Превью продакшн-сборки
npm run preview -- --port 4173
# Откройте: http://localhost:4173
```

### Быстрые проверки
- Откройте сайт и убедитесь, что в консоли браузера нет ошибок
- Переходите между страницами через `Navbar` (например, `TaskView`, `ProfileView`)
- HMR: отредактируйте `src/components/HelloWorld.vue` и сохраните — страница обновится
- Превью: файлы `dist/assets/*` отдаются, ошибок 404 нет

### Примечания
- `dist/` генерируется; обычно её не редактируют и не коммитят
- Алиас `@` в импортах указывает на `src` (не для путей в HTML)
- Деплой под под-путём? Установите `base` в `vite.config.js` (или `base: './'` для файлового хостинга)


## Запуск и тестирование (Linux)

```bash
# 1) Проверка версий
node -v   # рекомендуются v18+ (или v20+)
npm -v

# 2) Установка зависимостей (детерминированно)
cd /path/to/todo_front
npm ci    # если возникнут ошибки, используйте: npm install

# 3) Запуск dev-сервера (HMR)
npm run dev
# Откройте: http://localhost:5173
# Если порт занят:
# npm run dev -- --port 5174

# 4) Сборка продакшн-бандла
npm run build
# Вывод: ./dist

# 5) Превью продакшн-сборки
npm run preview -- --port 4173
# Откройте: http://localhost:4173
```

### Частые проблемы (Linux)
- Ошибка прав на `node_modules` — не запускайте `npm` с `sudo`, почините владельца: `sudo chown -R $USER:$USER node_modules` (или удалите папку и выполните `npm ci` заново).
- Несовпадение версии Node — установите актуальную через `nvm`:
  ```bash
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  source ~/.bashrc
  nvm install --lts
  ```
- Если проект будет разворачиваться под под-путём, настройте `base` в `vite.config.js`.


## Деплой на сервер (Linux + Nginx, без CI/CD)

### 1) Сборка локально
```bash
npm ci
npm run build  # получим ./dist
```

### 2) Создать директории на сервере
```bash
ssh user@handoverlearn.ru
sudo mkdir -p /var/www/handoverlearn.ru/dist
```

### Установка Nginx
```bash
sudo apt update && sudo apt install -y nginx
```

Подготовить каталог выдачи статики
```bash
sudo mkdir -p /var/www/handoverlearn.ru/dist
sudo chown -R www-data:www-data /var/www/handoverlearn.ru
sudo chmod -R 755 /var/www/handoverlearn.ru
```

### 3) Создать конфиг сайта
```bash
sudo tee /etc/nginx/sites-available/handoverlearn.ru >/dev/null <<'NGINX'
server {
  listen 80;
  server_name handoverlearn.ru;

  root /var/www/handoverlearn.ru/dist;
  index index.html;

  # Статика с кэшем
  location ~* \.(js|css|svg|png|jpg|jpeg|gif|ico|woff2?)$ {
    expires 7d;
    add_header Cache-Control "public, max-age=604800, immutable";
    try_files $uri =404;
  }

  # SPA fallback
  location / {
    try_files $uri $uri/ /index.html;
  }

  # Прокси API → FastAPI (127.0.0.1:8000)
  location /api/ {
    proxy_pass http://127.0.0.1:8000/api/;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_read_timeout 60s;
    proxy_connect_timeout 5s;
  }
}
NGINX
```
Активация:
```bash
# sudo tee /etc/nginx/sites-available/handoverlearn.ru >/dev/null < handoverlearn.ru.conf
sudo ln -s /etc/nginx/sites-available/handoverlearn.ru /etc/nginx/sites-enabled/handoverlearn.ru
sudo nginx -t && sudo systemctl reload nginx
```

### 4) HTTPS (Let’s Encrypt)
```bash
sudo apt-get update && sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d handoverlearn.ru --redirect --hsts
```

### 5) Заливка сборки на сервер
- Windows (PowerShell, OpenSSH установлен):
```powershell
scp -r dist/* user@handoverlearn.ru:/var/www/handoverlearn.ru/dist/
```
- Linux/macOS:
```bash
scp -r dist/* user@handoverlearn.ru:/var/www/handoverlearn.ru/dist/
```

### 6) Обновление версии
```bash
# локально
npm run build
# копируем обновлённый dist
scp -r dist/* user@handoverlearn.ru:/var/www/handoverlearn.ru/dist/
# перезапуск Nginx не требуется, если конфиг не менялся
```

### 7) Проверки
```bash
# сайт
curl -I https://handoverlearn.ru
# API (через прокси Nginx)
curl -I https://handoverlearn.ru/api/main/TEST
```
Откройте в браузере: `https://handoverlearn.ru` — убедитесь, что роуты SPA работают (нет 404 на обновлении страницы).

### 8) Примечания
- Если фронт и API под одним доменом (`https://handoverlearn.ru`) — CORS на бэке не нужен.
- Для локальной разработки с удалённым API оставьте CORS для `http://localhost:5173`.
- В Telegram BotFather обновите Web App URL на `https://handoverlearn.ru`.


## Директории на сервере (куда класть файлы)

- **Статика фронта (web-root)**: `/var/www/handoverlearn.ru/dist`
  - сюда копировать содержимое локальной папки `dist/`. 
        Для фронта создается конфигурция в папке dict. только ее содержимое нужно лить на сервер
  - права: владелец — web‑пользователь или ваш деплой‑пользователь
  - пример:
    ```bash
    sudo mkdir -p /var/www/handoverlearn.ru/dist
    sudo chown -R $USER:$USER /var/www/handoverlearn.ru
    ```

- **Конфиги Nginx**:
  - доступный сайт: `/etc/nginx/sites-available/handoverlearn.ru`
  - включённый сайт (symlink): `/etc/nginx/sites-enabled/handoverlearn.ru`
  - команды:
    ```bash
    sudo ln -s /etc/nginx/sites-available/handoverlearn.ru /etc/nginx/sites-enabled/handoverlearn.ru
    sudo nginx -t && sudo systemctl reload nginx
    ```

- **Логи Nginx** (по умолчанию):
  - `/var/log/nginx/access.log`
  - `/var/log/nginx/error.log`
  - посмотреть последние записи:
    ```bash
    sudo tail -n 100 /var/log/nginx/access.log
    sudo tail -n 100 /var/log/nginx/error.log
    ```

- **Сертификаты Let’s Encrypt** (автоматически):
  - `/etc/letsencrypt/live/handoverlearn.ru/` — symlink на актуальные ключи
  - не копируйте сюда ничего вручную; управляет `certbot`

- **Бэкенд (FastAPI)**:
  - работает локально на сервере: `127.0.0.1:8000`
  - Nginx проксирует `/api` на этот адрес; файлы бэкенда хранятся там, где вы их развернули (не требуется класть их в `/var/www/...`)


