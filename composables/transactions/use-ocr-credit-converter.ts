import type { OcrCreditCsvRow, ConvertedCreditData } from '~/types/ocr'

/**
 * OCR入金CSVをパースしてJSON形式に変換するComposable
 */
export const useOcrCreditConverter = () => {
  /**
   * CSVファイルを読み込んでパース
   */
  const parseCsvFile = (file: File): Promise<OcrCreditCsvRow[]> => {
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
   * CSV文字列をパース（ダブルクォート対応）
   */
  const parseCSV = (csvText: string): OcrCreditCsvRow[] => {
    const lines = csvText.split('\n').filter((line) => line.trim())
    if (lines.length < 2) {
      throw new Error('CSVファイルが空か、ヘッダー行のみです')
    }

    // CSVの1行を適切にパース（ダブルクォート内のカンマを考慮）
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
    const rows: OcrCreditCsvRow[] = []

    for (let i = 1; i < lines.length; i++) {
      const values = parseCsvLine(lines[i])
      const row: Record<string, string> = {}

      headers.forEach((header, index) => {
        row[header] = values[index] || ''
      })

      rows.push(row as unknown as OcrCreditCsvRow)
    }

    return rows
  }

  /**
   * OCRデータをAPI送信用のJSON形式に変換
   */
  const convertToApiFormat = (
    rows: OcrCreditCsvRow[]
  ): ConvertedCreditData[] => {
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

      return {
        order_number: row.注文書番号 || '',
        order_id: row['オーダーID/物件ID'] || '',
        branch_number: row.枝番号 || null,
        supplier_code: row.取引先コード || '',
        invoice_type: row.請求の種別 || '',
        tax_rate: row.税率 || '',
        invoice_amount_with_tax: toNumber(row['請求金額(税込)']),
        invoice_amount_pre_tax: toNumber(row['請求金額(税別)']),
        interim_wip_received_with_tax: toNumber(
          row['中間金内未成受入相当額(税込)']
        ),
        interim_wip_received_pre_tax: toNumber(
          row['中間金内未成受入相当額(税別)']
        ),
        interim_completed_work_with_tax: toNumber(
          row['中間金内完成出来高相当額(税込)']
        ),
        interim_completed_work_pre_tax: toNumber(
          row['中間金内完成出来高相当額(税別)']
        ),
        account_name: row.科目名 || null,
        payment_method: row.入金方法 || '',
        electronic_bill_ratio: toNumber(row['でんさい/手形比率']),
        cash_transfer_amount_with_tax: toNumber(row['現金振込額(税込)']),
        cash_transfer_amount_pre_tax: toNumber(row['現金振込額(税別)']),
        electronic_bill_amount_with_tax: toNumber(
          row['でんさい/手形振込額(税込)']
        ),
        electronic_bill_amount_pre_tax: toNumber(
          row['でんさい/手形振込額(税別)']
        ),
        cash_payment_scheduled_date: toDate(row.現金入金予定日),
        cash_payment_confirmed_date: toDate(row.現金入金確認日),
        electronic_bill_issue_date: toDate(row['でんさい/手形 発生日']),
        electronic_bill_site_days: toNumber(row['でんさい/手形 サイト日数']),
        electronic_bill_due_date: toDate(row['でんさい/手形 支払期日']),
        electronic_bill_payment_confirmed_date: toDate(
          row['でんさい/手形 入金確認日']
        ),
        invoice_issue_date: toDate(row.請求書発行日),
        invoice_number: row.請求書番号 || null,
        recording_date: toDate(row.計上日),
        acceptance_date: toDate(row.検収日),
        remarks: row.備考 || null,
      }
    })
  }

  /**
   * 変換結果をCSVにエクスポート
   */
  const exportToCsv = (data: ConvertedCreditData[], filename: string) => {
    const headers = [
      '注文書番号',
      'オーダーID',
      '枝番号',
      '取引先コード',
      '請求の種別',
      '税率',
      '請求金額(税込)',
      '請求金額(税別)',
      '中間金内未成受入相当額(税込)',
      '中間金内未成受入相当額(税別)',
      '中間金内完成出来高相当額(税込)',
      '中間金内完成出来高相当額(税別)',
      '科目名',
      '入金方法',
      'でんさい/手形比率',
      '現金振込額(税込)',
      '現金振込額(税別)',
      'でんさい/手形振込額(税込)',
      'でんさい/手形振込額(税別)',
      '現金入金予定日',
      '現金入金確認日',
      'でんさい/手形 発生日',
      'でんさい/手形 サイト日数',
      'でんさい/手形 支払期日',
      'でんさい/手形 入金確認日',
      '請求書発行日',
      '請求書番号',
      '計上日',
      '検収日',
      '備考',
    ]

    const rows = data.map((item) => [
      item.order_number,
      item.order_id,
      item.branch_number ?? '',
      item.supplier_code,
      item.invoice_type,
      item.tax_rate,
      item.invoice_amount_with_tax ?? '',
      item.invoice_amount_pre_tax ?? '',
      item.interim_wip_received_with_tax ?? '',
      item.interim_wip_received_pre_tax ?? '',
      item.interim_completed_work_with_tax ?? '',
      item.interim_completed_work_pre_tax ?? '',
      item.account_name ?? '',
      item.payment_method,
      item.electronic_bill_ratio ?? '',
      item.cash_transfer_amount_with_tax ?? '',
      item.cash_transfer_amount_pre_tax ?? '',
      item.electronic_bill_amount_with_tax ?? '',
      item.electronic_bill_amount_pre_tax ?? '',
      item.cash_payment_scheduled_date ?? '',
      item.cash_payment_confirmed_date ?? '',
      item.electronic_bill_issue_date ?? '',
      item.electronic_bill_site_days ?? '',
      item.electronic_bill_due_date ?? '',
      item.electronic_bill_payment_confirmed_date ?? '',
      item.invoice_issue_date ?? '',
      item.invoice_number ?? '',
      item.recording_date ?? '',
      item.acceptance_date ?? '',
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
