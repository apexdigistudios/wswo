# Featured sermon MP4 files

Drop your two paired sermon videos into this folder in VS Code:

- `sermon-twi.mp4` → plays when **Twi (Original)** is selected
- `sermon-english.mp4` → plays when **English (Abroad)** is selected

They are referenced in the app as:

- `/videos/sermon-twi.mp4`
- `/videos/sermon-english.mp4`

See `LOCAL_SERMON_TWI_SRC` and `LOCAL_SERMON_ENGLISH_SRC` at the top of
`src/screens/media/catalogue.ts`. Until the files exist, the featured player
shows a short “Add your MP4 file” hint instead of breaking the layout.
