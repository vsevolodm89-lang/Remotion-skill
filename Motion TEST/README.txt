Пин в Pinterest (исходная ссылка):
  https://ru.pinterest.com/pin/211174979171702/

Нормальный референс-ролик (скачан с пина через yt-dlp, HLS собран в один файл):
  pinterest-pin-211174979171702.mp4
  Параметры: 720×810, h264, ~8,3 с, ~786 КБ (короткий клип с пина).

  Повторная загрузка (yt-dlp ставится на E: в проект, не на диск C):
    $env:PYTHONPATH = "E:\Cursor\2026_04_13 TSX RU\.tools\yt-dlp"
    python -m yt_dlp -f "bv*+ba/b" --merge-output-format mp4 -o "E:\Cursor\2026_04_13 TSX RU\Motion TEST\pinterest-pin-211174979171702.%(ext)s" "https://ru.pinterest.com/pin/211174979171702/"

Старый файл с Pinterest (частая ловушка):
  pin-de-danton-del-aguila-em-animatib-id-ias-de-mar-hd-720p.mp4
  Это не видео, а крошечный HLS-плейлист без сегментов рядом (~0,8 КБ). Его можно удалить, чтобы не путаться.

Повтор стиля в Remotion:
  Исходник: E:\Cursor\APPS\Remotion\src\MotionTestStyleCards.tsx
  Композиция в Studio: MotionTestStyleCards
  Слайд 1: как в примере Pinterest / Chrome — светлый фон, синяя «экранная» карточка, June's / Chrome,
    круглое фото из вашего PNG (лежит в папке ролика:
    E:\Cursor\APPS\Remotion\public\videos\motion-test-style-cards\media\chrome-pin-card1-hero.png),
    плавающие мини-карточки и точки снизу.
  Слайды 2–6: прежний формат «белая карточка + фото + текст».
  Рендер (итоговый mp4 внутри репозитория Remotion):
    cd E:\Cursor\APPS\Remotion
    npm run render:motion-test-style-cards
    → public\videos\motion-test-style-cards\out\motion-test-style-cards.mp4
  Короткая версия (3 слайда):
    npm run render:motion-test-style-cards-3
    → public\videos\motion-test-style-cards-3\out\motion-test-style-cards-3.mp4

Тестовые фото (папка только этого ролика):
  E:\Cursor\APPS\Remotion\public\videos\motion-test-style-cards\media\1.jpg … 5.jpg

Свои фото:
  Замените файлы в media\ теми же именами и пересоберите ролик.
  Тексты слайдов правятся в E:\Cursor\APPS\Remotion\src\MotionTestStyleCards.tsx (массив в makeChromeSlides).
