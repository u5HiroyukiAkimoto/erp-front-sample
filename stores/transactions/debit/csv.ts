// // stores/transactions/credit-csv-api.ts
// import { defineStore } from 'pinia'

// type UploadUrlResponse = { url: string; job_id: string }
// type JobStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
// type UploadResultResponse = {
//   job_id: string
//   status: JobStatus
//   error_detail?: string | null
//   created_at: string
//   updated_at: string
//   target_records?: unknown[]
// }

// export const useCreditCsvApiStore = defineStore('creditCsvApi', () => {
//   const apiBase =
//     'https://ripsrxqhz3.execute-api.ap-northeast-1.amazonaws.com/prod'
//   const idToken = useCookie<string | null>('id_token')

//   const authHeader = () => {
//     if (!idToken.value) throw new Error('ID token is missing')
//     return { Authorization: `Bearer ${idToken.value}` } // Bearer なし
//   }

//   const getUploadUrl = async (fileName: string) => {
//     const res = await $fetch<UploadUrlResponse>(
//       `${apiBase}/v1/credits/csv/jobs/upload-url`,
//       {
//         method: 'POST',
//         headers: {
//           ...authHeader(),
//           'Content-Type': 'application/json',
//         },
//         body: { file_name: fileName },
//       }
//     )
//     return { url: res.url, jobId: res.job_id }
//   }

//   const getUploadResult = async (jobId: string) => {
//     const r = await $fetch<UploadResultResponse>(
//       `${apiBase}/v1/credits/csv/jobs/${encodeURIComponent(jobId)}/result`,
//       {
//         headers: authHeader(),
//       }
//     )
//     return {
//       jobId: r.job_id,
//       status: r.status,
//       errorDetail: r.error_detail ?? null,
//       createdAt: r.created_at,
//       updatedAt: r.updated_at,
//       targetRecords: r.target_records ?? [],
//     }
//   }

//   return { getUploadUrl, getUploadResult }
// })
