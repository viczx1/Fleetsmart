import { useState, useMemo } from 'react'
import { 
  Search, 
  Folder, 
  FileText, 
  Download, 
  Eye, 
  UploadCloud, 
  CheckCircle, 
  AlertTriangle, 
  Plus,
  RefreshCw,
  FolderOpen,
  Calendar
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'

interface DocumentItem {
  id: string
  name: string
  category: 'rc' | 'fitness' | 'permit' | 'puc' | 'driver_doc'
  reference: string
  referenceType: 'truck' | 'driver'
  fileSize: string
  uploadDate: string
  expiryDate: string
  status: 'valid' | 'expired' | 'warning'
}

const INITIAL_DOCS: DocumentItem[] = [
  { id: 'DOC-001', name: 'MH12QW1234 Registration Certificate', category: 'rc', reference: 'MH12QW1234', referenceType: 'truck', fileSize: '2.4 MB', uploadDate: '2026-01-10', expiryDate: '2030-05-15', status: 'valid' },
  { id: 'DOC-002', name: 'KA51AA9999 National Permit (NP)', category: 'permit', reference: 'KA51AA9999', referenceType: 'truck', fileSize: '1.8 MB', uploadDate: '2026-02-14', expiryDate: '2026-06-29', status: 'warning' },
  { id: 'DOC-003', name: 'MH12QW1234 Fitness Certificate', category: 'fitness', reference: 'MH12QW1234', referenceType: 'truck', fileSize: '3.1 MB', uploadDate: '2025-07-02', expiryDate: '2026-07-02', status: 'warning' },
  { id: 'DOC-004', name: 'DL01XX5555 PUC Certificate', category: 'puc', reference: 'DL01XX5555', referenceType: 'truck', fileSize: '850 KB', uploadDate: '2026-05-18', expiryDate: '2026-07-18', status: 'valid' },
  { id: 'DOC-005', name: 'Rajesh Kumar HMV License', category: 'driver_doc', reference: 'Rajesh Kumar', referenceType: 'driver', fileSize: '1.2 MB', uploadDate: '2024-07-24', expiryDate: '2026-07-24', status: 'valid' },
  { id: 'DOC-006', name: 'UP16T4321 State Road Permit', category: 'permit', reference: 'UP16T4321', referenceType: 'truck', fileSize: '2.1 MB', uploadDate: '2025-08-10', expiryDate: '2026-05-10', status: 'expired' }
]

export default function DocumentsPage() {
  const [docs, setDocs] = useState<DocumentItem[]>(INITIAL_DOCS)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const filteredDocs = useMemo(() => {
    return docs.filter(d => {
      const matchesSearch = 
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.reference.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = categoryFilter === 'all' || d.category === categoryFilter
      return matchesSearch && matchesCategory
    })
  }, [docs, searchQuery, categoryFilter])

  const handleUpload = () => {
    toast.success('Document uploaded successfully!', {
      description: 'AI document scanner initiated. Synchronizing registration stats.'
    })
    
    // Simulate adding an uploaded item
    const newItem: DocumentItem = {
      id: `DOC-00${docs.length + 1}`,
      name: 'Uploaded Mock Document.pdf',
      category: 'puc',
      reference: 'TEMP-TRUCK',
      referenceType: 'truck',
      fileSize: '1.2 MB',
      uploadDate: new Date().toISOString().split('T')[0],
      expiryDate: '2027-06-30',
      status: 'valid'
    }
    setDocs(prev => [newItem, ...prev])
  }

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'rc': return 'Registration (RC)'
      case 'fitness': return 'Fitness Cert'
      case 'permit': return 'Permit Book'
      case 'puc': return 'PUC Pollution'
      case 'driver_doc': return 'Driver License / Medical'
      default: return cat.toUpperCase()
    }
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Documents Vault" 
          subtitle="A digitized secure vault for RCs, permits, PUC files, insurance certificates, and driver documentation" 
        />
        <button 
          onClick={() => toast.info('Vahan Document Auto-Sync is ACTIVE')}
          className="px-3 py-1.5 bg-bg-surface border border-border text-xs text-text-primary rounded-sm hover:bg-bg-surface2 transition-all flex items-center gap-1.5 font-medium"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Sync Vahan Portal
        </button>
      </div>

      {/* Main workspace layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left pane: folders & uploading */}
        <div className="w-full lg:w-80 border-r border-border p-4 flex flex-col gap-4 overflow-y-auto flex-shrink-0">
          
          {/* Uploader Box */}
          <div 
            onClick={handleUpload}
            className="border-2 border-dashed border-border hover:border-white/40 bg-bg-surface hover:bg-bg-surface2 rounded-md p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 group"
          >
            <UploadCloud className="w-8 h-8 text-text-muted group-hover:text-white transition-colors" />
            <p className="text-xs font-semibold text-white">Upload Documents</p>
            <p className="text-[10px] text-text-muted">Drag & drop PDF, JPG files or click to browse</p>
          </div>

          {/* Folder Navigation */}
          <div className="space-y-1">
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2">Vault Folders</p>
            
            <button
              onClick={() => setCategoryFilter('all')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-xs transition-colors ${
                categoryFilter === 'all' ? 'bg-white text-black font-semibold' : 'text-text-primary hover:bg-bg-surface'
              }`}
            >
              <span className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4" /> All Files
              </span>
              <span className="font-mono text-[10px]">{docs.length}</span>
            </button>

            {(['rc', 'fitness', 'permit', 'puc', 'driver_doc'] as const).map(cat => {
              const count = docs.filter(d => d.category === cat).length
              const isSelected = categoryFilter === cat
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-xs transition-colors ${
                    isSelected ? 'bg-white text-black font-semibold' : 'text-text-primary hover:bg-bg-surface'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-text-muted" />
                    {getCategoryLabel(cat)}
                  </span>
                  <span className="font-mono text-[10px]">{count}</span>
                </button>
              )
            })}
          </div>

        </div>

        {/* Right pane: Document List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          
          {/* Query Bar */}
          <div className="relative flex-shrink-0">
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search documents by name, vehicle reg, driver name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-bg-surface border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
            />
          </div>

          {/* Docs Listing */}
          {filteredDocs.length === 0 ? (
            <div className="bg-bg-surface border border-border rounded-md p-10 text-center flex flex-col items-center justify-center gap-3">
              <FileText className="w-10 h-10 text-text-muted" />
              <p className="text-sm font-semibold text-white">Folder is Empty</p>
              <p className="text-xs text-text-muted">No documents found matching this folder or search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredDocs.map(doc => (
                <div 
                  key={doc.id}
                  className="bg-bg-surface border border-border hover:border-white/10 rounded-md p-4 flex flex-col justify-between gap-3 shadow-card transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-sm bg-white/5 border border-border flex items-center justify-center flex-shrink-0 text-text-muted">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white leading-tight">{doc.name}</h4>
                        <span className="text-[10px] text-text-muted mt-1 block">
                          Size: {doc.fileSize} | Uploaded: {doc.uploadDate}
                        </span>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 text-[8px] font-bold uppercase rounded-full border ${
                      doc.status === 'valid'
                        ? 'bg-success/10 text-success border-success/20'
                        : doc.status === 'warning'
                        ? 'bg-warning/10 text-warning border-warning/20'
                        : 'bg-danger/10 text-danger border-danger/20'
                    }`}>
                      {doc.status}
                    </span>
                  </div>

                  <div className="border-t border-border/40 pt-3 flex items-center justify-between text-[10px] text-text-muted">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-white uppercase text-[9px] bg-zinc-800 border border-zinc-700 px-1.5 py-0.2 rounded-sm">
                        {doc.category}
                      </span>
                      <span>
                        Ref:{' '}
                        {doc.referenceType === 'truck' ? (
                          <strong className="font-mono text-white">{doc.reference}</strong>
                        ) : (
                          <strong className="text-white">{doc.reference}</strong>
                        )}
                      </span>
                    </div>

                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Expiry: <strong className="text-white">{doc.expiryDate}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 mt-1">
                    <button 
                      onClick={() => toast.success(`Mock PDF download triggered for doc ID: ${doc.id}`)}
                      className="flex-1 py-1.5 bg-bg-surface2 hover:bg-bg-surface3 border border-border text-white text-[10px] font-bold rounded-sm transition-colors flex items-center justify-center gap-1"
                    >
                      <Download className="w-3 h-3" /> Download PDF
                    </button>
                    <button 
                      onClick={() => toast.info(`Viewing mockup document ${doc.name}`)}
                      className="px-2.5 py-1.5 bg-bg-surface2 hover:bg-bg-surface3 border border-border text-white text-[10px] font-bold rounded-sm transition-colors"
                      title="View File"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  )
}
