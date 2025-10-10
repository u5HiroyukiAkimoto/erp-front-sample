export const useTableReportFormatters = () => {
  const formatBooleanText = (value: boolean | null | undefined): string =>
    value === true ? '完成' : '未成'

  return {
    formatBooleanText,
  }
}
