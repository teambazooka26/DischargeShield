import React, { useState, useRef } from 'react';
import { 
  LogOut, FolderPlus, Folder, FolderOpen, Upload, FileText, 
  ArrowUpAZ, ArrowDownAZ, CalendarArrowUp, Trash2, ArrowLeft, X,
  User, Mail, Phone, Calendar
} from 'lucide-react';

interface MedicalDocument {
  id: string;
  name: string;
  date: string; // ISO string
  size: string;
}

interface MedicalFolder {
  id: string;
  name: string;
  documents: MedicalDocument[];
  createdAt: string;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  dob: string;
  avatar?: string;
}

interface AccountScreenProps {
  onLogout: () => void;
  onBack: () => void;
}

type SortMode = 'a-z' | 'z-a' | 'date';

const MOCK_USER: UserProfile = {
  name: 'Raj Kumar Sharma',
  email: 'raj.sharma@example.com',
  phone: '+91 98765 43210',
  dob: '15/03/1985',
};

export function AccountScreen({ onLogout, onBack }: AccountScreenProps) {
  const [folders, setFolders] = useState<MedicalFolder[]>([]);
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('date');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const user = MOCK_USER;

  // Create folder
  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const folder: MedicalFolder = {
      id: Date.now().toString(),
      name: newFolderName.trim(),
      documents: [],
      createdAt: new Date().toISOString(),
    };
    setFolders([...folders, folder]);
    setNewFolderName('');
    setIsCreatingFolder(false);
  };

  // Delete folder
  const handleDeleteFolder = (id: string) => {
    setFolders(folders.filter(f => f.id !== id));
    if (openFolderId === id) setOpenFolderId(null);
  };

  // Upload document to open folder
  const handleDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !openFolderId) return;

    const doc: MedicalDocument = {
      id: Date.now().toString(),
      name: file.name,
      date: new Date().toISOString(),
      size: (file.size / 1024).toFixed(1) + ' KB',
    };

    setFolders(folders.map(f => 
      f.id === openFolderId 
        ? { ...f, documents: [...f.documents, doc] } 
        : f
    ));
    e.target.value = '';
  };

  // Delete document
  const handleDeleteDoc = (docId: string) => {
    if (!openFolderId) return;
    setFolders(folders.map(f =>
      f.id === openFolderId
        ? { ...f, documents: f.documents.filter(d => d.id !== docId) }
        : f
    ));
  };

  // Get sorted documents
  const getSortedDocs = (docs: MedicalDocument[]) => {
    const sorted = [...docs];
    switch (sortMode) {
      case 'a-z':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'z-a':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'date':
        return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      default:
        return sorted;
    }
  };

  const openFolder = folders.find(f => f.id === openFolderId);

  return (
    <div className="min-h-[calc(100vh-100px)] px-4 md:px-8 py-8 max-w-6xl mx-auto w-full">

      {/* Top Bar */}
      <div className="flex items-center justify-between mb-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface transition-colors rounded-full px-4 py-2 hover:bg-surface-2 dark:hover:bg-ink-2/50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <h1 className="text-2xl font-bold text-ink dark:text-surface tracking-tight">My Account</h1>
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 px-5 py-2.5 bg-red/10 dark:bg-red-900/20 text-red dark:text-red-400 font-semibold text-sm rounded-xl hover:bg-red/20 dark:hover:bg-red-900/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-3xl p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
          
          {/* Avatar */}
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-mid/20 to-blue-soft dark:from-blue-900/40 dark:to-blue-800/20 flex items-center justify-center shrink-0 border-4 border-blue-soft dark:border-blue-900/50 shadow-sm">
            <User className="w-14 h-14 text-blue-mid dark:text-blue-400" />
          </div>
          
          {/* User Details Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 w-full">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-light dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-ink-4 dark:text-ink-3 uppercase tracking-wider">Full Name</p>
                <p className="text-[15px] font-semibold text-ink dark:text-surface">{user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-light dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-ink-4 dark:text-ink-3 uppercase tracking-wider">Email</p>
                <p className="text-[15px] font-semibold text-ink dark:text-surface">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-light dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-ink-4 dark:text-ink-3 uppercase tracking-wider">Phone</p>
                <p className="text-[15px] font-semibold text-ink dark:text-surface">{user.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-light dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-ink-4 dark:text-ink-3 uppercase tracking-wider">Date of Birth</p>
                <p className="text-[15px] font-semibold text-ink dark:text-surface">{user.dob}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Folders Section */}
      <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-3xl p-6 md:p-8">
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-ink dark:text-surface tracking-tight">Medical Document Folders</h2>
          {!openFolderId && (
            <button
              onClick={() => setIsCreatingFolder(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-mid hover:bg-blue-600 text-white font-semibold text-sm rounded-xl transition-colors shadow-sm"
            >
              <FolderPlus className="w-4 h-4" />
              New Folder
            </button>
          )}
          {openFolderId && (
            <button
              onClick={() => setOpenFolderId(null)}
              className="flex items-center gap-2 px-4 py-2.5 bg-surface-2 dark:bg-ink-2 hover:bg-surface-3 dark:hover:bg-ink-3 text-ink dark:text-surface font-semibold text-sm rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Folders
            </button>
          )}
        </div>

        {/* Create Folder Modal */}
        {isCreatingFolder && (
          <div className="mb-6 p-5 bg-blue-light/30 dark:bg-blue-900/10 border border-blue-soft dark:border-blue-900/30 rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
              placeholder="e.g. Heart Surgery 2024, Diabetes Reports..."
              className="flex-1 h-[44px] px-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all text-[14px]"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={handleCreateFolder}
                className="px-5 py-2.5 bg-blue-mid hover:bg-blue-600 text-white font-semibold text-sm rounded-xl transition-colors"
              >
                Create
              </button>
              <button
                onClick={() => { setIsCreatingFolder(false); setNewFolderName(''); }}
                className="p-2.5 text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface hover:bg-surface-2 dark:hover:bg-ink-2 rounded-xl transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Folders Grid */}
        {!openFolderId && (
          <div>
            {folders.length === 0 && !isCreatingFolder && (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-2 dark:bg-ink-2 flex items-center justify-center">
                  <Folder className="w-8 h-8 text-ink-4 dark:text-ink-3" />
                </div>
                <p className="text-ink-4 dark:text-ink-3 text-[15px] font-medium mb-1">No folders yet</p>
                <p className="text-ink-4/60 dark:text-ink-3/50 text-[13px]">Create a folder to start organizing your medical documents</p>
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {folders.map((folder) => (
                <div
                  key={folder.id}
                  className="group relative bg-surface-2 dark:bg-ink-2/50 border border-border dark:border-ink-3 rounded-2xl p-5 cursor-pointer hover:border-blue-mid/40 dark:hover:border-blue-400/30 hover:shadow-sm transition-all"
                  onClick={() => setOpenFolderId(folder.id)}
                >
                  <Folder className="w-10 h-10 text-blue-mid dark:text-blue-400 mb-3" />
                  <p className="text-[14px] font-bold text-ink dark:text-surface truncate">{folder.name}</p>
                  <p className="text-[12px] text-ink-4 dark:text-ink-3 mt-1">{folder.documents.length} document{folder.documents.length !== 1 ? 's' : ''}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDeleteFolder(folder.id); }}
                    className="absolute top-3 right-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 text-ink-4 hover:text-red dark:text-ink-3 dark:hover:text-red-400 hover:bg-red/10 dark:hover:bg-red-900/20 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open Folder View */}
        {openFolderId && openFolder && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <FolderOpen className="w-6 h-6 text-blue-mid dark:text-blue-400" />
                <h3 className="text-[17px] font-bold text-ink dark:text-surface">{openFolder.name}</h3>
                <span className="text-[12px] text-ink-4 dark:text-ink-3 bg-surface-2 dark:bg-ink-2 px-2.5 py-1 rounded-full">{openFolder.documents.length} files</span>
              </div>
              <div className="flex items-center gap-2">
                {/* Sort Buttons */}
                <div className="flex items-center bg-surface-2 dark:bg-ink-2 rounded-xl p-1 gap-0.5">
                  <button
                    onClick={() => setSortMode('a-z')}
                    className={`p-2 rounded-lg text-[12px] font-medium transition-colors ${sortMode === 'a-z' ? 'bg-blue-mid text-white' : 'text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface'}`}
                    title="Sort A-Z"
                  >
                    <ArrowUpAZ className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSortMode('z-a')}
                    className={`p-2 rounded-lg text-[12px] font-medium transition-colors ${sortMode === 'z-a' ? 'bg-blue-mid text-white' : 'text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface'}`}
                    title="Sort Z-A"
                  >
                    <ArrowDownAZ className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSortMode('date')}
                    className={`p-2 rounded-lg text-[12px] font-medium transition-colors ${sortMode === 'date' ? 'bg-blue-mid text-white' : 'text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface'}`}
                    title="Sort by Date"
                  >
                    <CalendarArrowUp className="w-4 h-4" />
                  </button>
                </div>

                {/* Upload Button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-mid hover:bg-blue-600 text-white font-semibold text-sm rounded-xl transition-colors shadow-sm"
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
                <input 
                  ref={fileInputRef} 
                  type="file" 
                  className="hidden" 
                  accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                  onChange={handleDocUpload} 
                />
              </div>
            </div>

            {openFolder.documents.length === 0 ? (
              <div className="text-center py-14 border-2 border-dashed border-border dark:border-ink-3 rounded-2xl">
                <Upload className="w-8 h-8 text-ink-4 dark:text-ink-3 mx-auto mb-3" />
                <p className="text-ink-4 dark:text-ink-3 text-[14px] font-medium">No documents yet</p>
                <p className="text-ink-4/60 dark:text-ink-3/50 text-[13px] mt-1">Click Upload to add medical documents to this folder</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {getSortedDocs(openFolder.documents).map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-surface-2 dark:bg-ink-2/50 border border-border dark:border-ink-3 rounded-xl hover:border-blue-mid/20 dark:hover:border-blue-400/20 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-blue-light dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-blue-mid dark:text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-ink dark:text-surface truncate">{doc.name}</p>
                        <p className="text-[12px] text-ink-4 dark:text-ink-3">{doc.size} · {new Date(doc.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteDoc(doc.id)}
                      className="p-2 rounded-lg opacity-0 group-hover:opacity-100 text-ink-4 hover:text-red dark:text-ink-3 dark:hover:text-red-400 hover:bg-red/10 dark:hover:bg-red-900/20 transition-all shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
