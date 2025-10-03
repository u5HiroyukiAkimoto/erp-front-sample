import type {
  OcrCreditConversionResponse,
  OcrCreditPayload,
  OcrDebitConversionResponse,
  OcrDebitPayload,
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
    data: OcrCreditPayload[]
  ): Promise<OcrCreditConversionResponse> => {
    return await authenticatedFetch<OcrCreditConversionResponse>(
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
    data: OcrDebitPayload[]
  ): Promise<OcrDebitConversionResponse> => {
    return await authenticatedFetch<OcrDebitConversionResponse>(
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
