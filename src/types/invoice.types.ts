export type InvoiceStatus = 'draft' | 'pending' | 'paid' | 'overdue' | 'disputed'

export interface Invoice {
  id: string
  invoiceNumber: string
  tripId: string
  clientName: string
  clientGstin: string
  amount: number
  gstAmount: number
  totalAmount: number
  status: InvoiceStatus
  dueDate: string
  issuedDate: string
  paidDate?: string
  lrNumber: string
}
