<?php

return [

    // Reminders and e-mails: "today" is the local date here (docs/05).
    'timezone' => 'Africa/Casablanca',

    // HTTPS only (docs/04): http is sent to https, HSTS, cookies marked Secure. On by default on the live server.
    'https' => (bool) env('FORCE_HTTPS', env('APP_ENV') === 'production'),

    // Only if the host puts a proxy in front of PHP (https then arrives as X-Forwarded-Proto): its address(es), comma separated.
    // Empty = trust no proxy (the visitor's own address is used for the sign-in and portal limits).
    'trusted_proxies' => env('TRUSTED_PROXIES', ''),

    // Content-Security-Policy for the pages (docs/04), with three additions the app needs (the app wins, CLAUDE.md):
    //   img-src https://i.ytimg.com  — YouTube thumbnails on link cards;
    //   connect-src blob: data:      — saving or sharing a file that was just added, or an old file kept inside the document;
    //   media-src data:              — old voice notes and videos kept inside the document.
    'csp' => "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        ."font-src https://fonts.gstatic.com; img-src 'self' data: blob: https://i.ytimg.com; media-src 'self' blob: data:; "
        ."connect-src 'self' blob: data:; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",

    // Nightly backup (docs/06 §5): database dump + uploaded files, kept 14 days in storage/backups.
    'backup' => [
        'dir' => storage_path('backups'),
        'keep_days' => 14,
        'mysqldump' => env('BACKUP_MYSQLDUMP', 'mysqldump'),
        'tar' => env('BACKUP_TAR', 'tar'),
    ],

    // Uploaded files (docs/03 "Files").
    'assets' => [
        'max_file_bytes' => 20 * 1024 * 1024,                                   // 20 MB per file (the app checks it too)
        'max_bytes' => (int) env('ASSETS_MAX_BYTES', 20 * 1024 * 1024 * 1024), // Karim's quota, default 20 GB
        'min_free_disk_bytes' => 200 * 1024 * 1024,                             // below this, uploads answer store_unavailable

        // Allowed types: images, PDF, video (mp4, webm, mov), audio (webm, m4a, mp3, wav), office documents, text (docs/03),
        // and zip (Karim, 10 Dec 2026).
        'types' => [
            'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/svg+xml', 'image/avif', 'image/heic', 'image/heif', 'image/bmp',
            'application/pdf',
            'video/mp4', 'video/webm', 'video/quicktime',
            'audio/webm', 'audio/mp4', 'audio/x-m4a', 'audio/m4a', 'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/wave',
            'application/msword', 'application/vnd.ms-excel', 'application/vnd.ms-powerpoint',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'application/vnd.oasis.opendocument.text', 'application/vnd.oasis.opendocument.spreadsheet',
            'application/vnd.oasis.opendocument.presentation', 'application/rtf',
            'text/plain', 'text/csv', 'text/markdown',
            'application/zip', 'application/x-zip-compressed',
        ],

        // When the browser gives no type (application/octet-stream), the file name's extension decides.
        'extensions' => [
            'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'gif' => 'image/gif', 'webp' => 'image/webp',
            'svg' => 'image/svg+xml', 'avif' => 'image/avif', 'heic' => 'image/heic', 'heif' => 'image/heif', 'bmp' => 'image/bmp',
            'pdf' => 'application/pdf',
            'mp4' => 'video/mp4', 'm4v' => 'video/mp4', 'webm' => 'video/webm', 'mov' => 'video/quicktime',
            'm4a' => 'audio/mp4', 'mp3' => 'audio/mpeg', 'wav' => 'audio/wav',
            'doc' => 'application/msword', 'xls' => 'application/vnd.ms-excel', 'ppt' => 'application/vnd.ms-powerpoint',
            'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'pptx' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'odt' => 'application/vnd.oasis.opendocument.text', 'ods' => 'application/vnd.oasis.opendocument.spreadsheet',
            'odp' => 'application/vnd.oasis.opendocument.presentation', 'rtf' => 'application/rtf',
            'txt' => 'text/plain', 'csv' => 'text/csv', 'md' => 'text/markdown',
            'zip' => 'application/zip',
        ],
    ],

];
