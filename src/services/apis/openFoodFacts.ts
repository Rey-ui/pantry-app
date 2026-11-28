import { ScannedProduct } from "@/types/pantry";
import axios from "axios";

interface OpenFoodFactsResponse {
  status?: number;
  product?: {
    product_name?: string;
    product_name_en?: string;
    image_front_url?: string;
    image_url?: string;
    quantity?: string;
  };
}

interface OpenFoodFactsResponseByNAme {
  status?: number;
  products?: [
    {
      product_name?: string;
      product_name_en?: string;
      image_front_url?: string;
      image_url?: string;
      quantity?: string;
    },
  ];
}

const foodApi = axios.create({
  baseURL: "https://world.openfoodfacts.org",
  timeout: 10000,
  headers: {
    "User-Agent": "pantry-app/0.1 (https://github.com/Rey-ui)",
  },
});

export async function apiGetProductByBarcode(
  barcode: string,
): Promise<ScannedProduct | null> {
  //try {
  const { data } = await foodApi.get<OpenFoodFactsResponse>(
    `/api/v2/product/${encodeURIComponent(barcode)}.json`,
    {
      params: {
        fields:
          "product_name,product_name_en,image_front_url,image_url,quantity",
      },
    },
  );
  console.log(data);
  const product = data.product;
  if (data.status !== 1 || !product) {
    return null;
  }
  const response = {
    barcode,
    name:
      product.product_name?.trim() || product.product_name_en?.trim() || null,
    image_url: product.image_front_url || product.image_url || null,
    packageSize: product.quantity || null,
  };
  console.log(response);
  return response;
  // }

  // catch (error) {
  //   if (axios.isAxiosError(error) && error.response?.status === 404) {
  //     return null;
  //   }

  //   throw error;
  // }
}

// export async function apiSearchProductByName(
//   query: string,
//   signal?: AbortSignal,
// ): Promise<string | null> {
//   const { data } = await foodApi.get<OpenFoodFactsResponseByNAme>(
//     "/cgi/search.pl",
//     {
//       signal, // Передаем сигнал отмены в axios
//       params: {
//         search_terms: query.trim(),
//         search_simple: 1,
//         action: "process",
//         json: 1,
//         page_size: 1, // Нам нужна только первая (самая релевантная) картинка
//         fields: "product_name,image_front_small_url,image_front_url,image_url",
//       },
//     },
//   );

//   const firstProduct = data.products?.[0];
//   if (!firstProduct) return null;

//   return firstProduct.image_front_url || firstProduct.image_url || null;
// }

const SPOONACULAR_KEY = "7f94cd6d698a442d9832f2a71745fe4f";
interface SpoonacularIngredientResponse {
  results?: Array<{
    id: number;
    name: string;
    image: string; // Например: "sausage.jpg" или "milk.png"
  }>;
}

export async function apiSearchProductByName(
  query: string,
  signal?: AbortSignal,
): Promise<string | null> {
  const { data } = await axios.get<SpoonacularIngredientResponse>(
    "https://api.spoonacular.com/food/ingredients/search",
    {
      signal,
      params: {
        query: query.trim(),
        number: 1,
        apiKey: SPOONACULAR_KEY,
      },
    },
  );
  const firstItem = data.results?.[0];
  if (!firstItem || !firstItem.image) return null;

  // Собираем прямую ссылку на картинку 250x250 на белом фоне
  return `https://spoonacular.com/cdn/ingredients_250x250/${firstItem.image}`;
}
