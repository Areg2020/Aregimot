import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import am from "./locales/am/translation.json"
import en from "./locales/en/translation.json"
import ru from "./locales/ru/translation.json"

i18next.use(initReactI18next).init({
    resources:{
        am:{translation:am},
        en:{translation:en},
        ru:{translation:ru}
    },
    lng: "am",
    fallbackLng: "en",
})
export default i18next