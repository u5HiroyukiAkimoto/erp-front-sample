import type {
  ConvertedCreditData,
  ConvertedDebitData,
  OcrConversionResponse,
} from '~/types/ocr'

/**
 * OCRデータ変換API呼び出し用Composable
 */
export const useOcrConversionApi = () => {
  const { authenticatedFetch } = useAuthenticatedFetch()

  /**
   * 入金OCRデータを変換
   */
  const convertCreditOcr = async (
    data: ConvertedCreditData[]
  ): Promise<OcrConversionResponse> => {
    return await authenticatedFetch<OcrConversionResponse>(
      '/v1/credits/csv/convert',
      {
        method: 'POST',
        body: data,
      }
    )
  }

  /**
   * 出金OCRデータを変換
   */
  const convertDebitOcr = async (
    data: ConvertedDebitData[]
  ): Promise<OcrConversionResponse> => {
    return await authenticatedFetch<OcrConversionResponse>(
      '/v1/debits/csv/convert',
      {
        method: 'POST',
        body: data,
      }
    )
  }

  return {
    convertCreditOcr,
    convertDebitOcr,
  }
}
