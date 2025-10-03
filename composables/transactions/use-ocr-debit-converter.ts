import type {
  OcrDebitCsvRow,
  OcrDebitPayload,
  OcrDebitConversionRecord,
} from '~/types/ocr'

/**
 * OCR出金CSVをパースしてJSON形式に変換するComposable
 */
export const useOcrDebitConverter = () => {
  /**
   * CSVファイルを読み込んでパース
   */
  const parseCsvFile = (file: File): Promise<OcrDebitCsvRow[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const text = e.target?.result as string
          const rows = parseCSV(text)
          resolve(rows)
        } catch (error) {
          reject(error)
        }
      }

      reader.onerror = () =>
        reject(new Error('ファイルの読み込みに失敗しました'))
      reader.readAsText(file, 'UTF-8')
    })
  }

  /**
   * CSV文字列をパース(ダブルクォート対応)
   */
  const parseCSV = (csvText: string): OcrDebitCsvRow[] => {
    const lines = csvText.split('\n').filter((line) => line.trim())
    if (lines.length < 2) {
      throw new Error('CSVファイルが空か、ヘッダー行のみです')
    }

    // CSVの1行を適切にパース(ダブルクォート内のカンマを考慮)
    const parseCsvLine = (line: string): string[] => {
      const result: string[] = []
      let current = ''
      let inQuotes = false

      for (let i = 0; i < line.length; i++) {
        const char = line[i]

        if (char === '"') {
          inQuotes = !inQuotes
        } else if (char === ',' && !inQuotes) {
          result.push(current.trim())
          current = ''
        } else {
          current += char
        }
      }
      result.push(current.trim())
      return result
    }

    const headers = parseCsvLine(lines[0])
    const rows: OcrDebitCsvRow[] = []

    for (let i = 1; i < lines.length; i++) {
      const values = parseCsvLine(lines[i])
      const row: Record<string, string> = {}

      headers.forEach((header, index) => {
        row[header] = values[index] || ''
      })

      rows.push(row as unknown as OcrDebitCsvRow)
    }

    return rows
  }

  /**
   * OCRデータをAPI送信用のJSON形式に変換
   */
  const convertToApiFormat = (rows: OcrDebitCsvRow[]): OcrDebitPayload[] => {
    return rows.map((row) => {
      // 数値変換ヘルパー
      const toNumber = (value: string): number | null => {
        if (!value || value.trim() === '') return null
        const num = Number(value.replace(/,/g, ''))
        return isNaN(num) ? null : num
      }

      // 日付変換ヘルパー (YYYYMMDD形式をそのまま)
      const toDate = (value: string): string | null => {
        if (!value || value.trim() === '') return null
        return value.trim()
      }

      // 取引先コードを抽出 (例: "565,株式会社高昌" → "565")
      const extractSupplierCode = (value: string): string => {
        if (!value) return ''
        const parts = value.split(',')
        return parts[0]?.trim() || ''
      }

      return {
        order_number: row.注文書番号 || '',
        order_id: row['オーダーID/物件ID'] || '',
        supplier_code: extractSupplierCode(
          row['取引先コード.支払先名(取引先名)']
        ),
        account_name: row.科目名 || '',
        tax_rate: row.税率 || '',
        invoice_amount_with_tax: toNumber(row['支払金額金額(税込)']),
        invoice_amount_pre_tax: toNumber(row['支払金額(税別)']),
        invoice_number: row.請求書番号 || null,
        recording_date: toDate(row.計上日),
        cash_payment_scheduled_date: toDate(row.現金支払予定日),
        remarks: row.備考 || null,
      }
    })
  }

  /**
   * 変換結果をCSVにエクスポート
   */
  const exportToCsv = (data: OcrDebitConversionRecord[], filename: string) => {
    const headers = [
      'order_code',
      'order_number',
      'supplier_code',
      'category',
      'amount_pre_tax',
      'amount_with_tax',
      'tax_category',
      'tax_rate',
      'qualified_business_number',
      'invoice_number',
      'invoice_issue_date',
      'recording_date',
      'expected_debit_date',
      'remarks',
    ]

    const rows = data.map((item) => [
      item.order_code,
      item.order_number,
      item.supplier_code,
      item.category ?? '',
      item.amount_pre_tax ?? '',
      item.amount_with_tax ?? '',
      item.tax_category ?? '',
      item.tax_rate ?? '',
      item.qualified_business_number ?? '',
      item.invoice_number ?? '',
      item.invoice_issue_date ?? '',
      item.recording_date ?? '',
      item.expected_debit_date ?? '',
      item.remarks ?? '',
    ])

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n')

    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)

    link.setAttribute('href', url)
    link.setAttribute('download', filename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return {
    parseCsvFile,
    convertToApiFormat,
    exportToCsv,
  }
}
