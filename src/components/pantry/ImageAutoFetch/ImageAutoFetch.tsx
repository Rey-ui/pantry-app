import { apiSearchProductByName } from "@/services/apis/openFoodFacts";
import { ProductFormValues } from "@/types/pantry";
import axios from "axios";
import { useFormikContext } from "formik";
import { useEffect } from "react";

interface AutoImageProps {
  isCustomImage: boolean; // Флаг: true, если юзер выбрал фото из галереи или сканера
}

export const ImageAutoFetch = ({ isCustomImage }: AutoImageProps) => {
  const { values, setFieldValue } = useFormikContext<ProductFormValues>();

  useEffect(() => {
    // 1. Если фото уже выбрано вручную или через штрихкод — ничего не делаем
    if (isCustomImage) return;

    const query = values.name.trim();

    // 2. Если меньше 3 символов — очищаем авто-картинку и выходим
    if (query.length < 3) {
      if (values.image_url) {
        void setFieldValue("image_url", "", false);
      }
      return;
    }

    const controller = new AbortController();

    // 3. Ждем 800 мс после остановки печати
    const timerId = setTimeout(async () => {
      try {
        const foundImageUrl = await apiSearchProductByName(
          query,
          controller.signal,
        );
        console.log(foundImageUrl);
        if (controller.signal.aborted) return;
        // Записываем найденную картинку (или пустую строку, если не нашлось)
        await setFieldValue("image_url", foundImageUrl || "", false);
      } catch (err: unknown) {
        // Правильная типизированная проверка отмены запроса в Axios
        if (axios.isAxiosError(err) && err.code === "ERR_CANCELED") {
          return;
        }
        console.log("Image search error:", err);
      }
    }, 2000);

    // 4. Очистка при следующем нажатии клавиши или размонтировании
    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [values.name, isCustomImage]);

  return null; // Компонент невидимый, работает только как слушатель
};
