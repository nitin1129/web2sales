import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import {
  BadgeCheck,
  Check,
  CircleX,
  Clock,
  Copy,
  Eye,
  EyeOff,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  Users
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import api from '@/lib/apiClient';
import Pagination from '@/components/Pagination.jsx';

const PAGE_SIZE = 10;

const STATUS = {
  pending: { label: 'Pending', icon: Clock, cls: 'bg-amber-50 text-amber-700 ring-amber-200' },
  verified: {
    label: 'Verified',
    icon: BadgeCheck,
    cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
  },
  rejected: { label: 'Rejected', icon: CircleX, cls: 'bg-rose-50 text-rose-700 ring-rose-200' }
};

const formatDateTime = (d) => {
  if (!d) return '';
  try {
    return new Date(d).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '';
  }
};

const AdminPartnersPage = () => {
  const { toast } = useToast();
  const [partners, setPartners] = useState([]);
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState(null);
  const [revealed, setRevealed] = useState({});
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    setPage(1);
  }, [search, filter]);

  const load = async () => {
    try {
      const data = await api.adminListPartners();
      setPartners(data || []);
      setStatus('ready');
    } catch (err) {
      console.error('Failed to load partners', err);
      setStatus('error');
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Full bank / Aadhaar numbers are only fetched when asked for, and dropped
  // from memory again when hidden.
  const toggleReveal = async (id) => {
    if (revealed[id]) {
      setRevealed((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      return;
    }
    setBusyId(id);
    try {
      const details = await api.adminGetPartnerSensitive(id);
      setRevealed((prev) => ({ ...prev, [id]: details }));
    } catch (err) {
      toast({
        title: 'Could not load details',
        description: err.message || 'Please try again.',
        variant: 'destructive'
      });
    } finally {
      setBusyId(null);
    }
  };

  const changeStatus = async (id, nextStatus) => {
    setBusyId(id);
    try {
      const updated = await api.updatePartner(id, { status: nextStatus });
      setPartners((prev) => prev.map((p) => (p.id === id ? updated : p)));
      toast({ title: 'Status updated', description: `Marked as ${nextStatus}.` });
    } catch (err) {
      toast({
        title: 'Update failed',
        description: err.message || 'Please try again.',
        variant: 'destructive'
      });
    } finally {
      setBusyId(null);
    }
  };

  const onDelete = async (id, name) => {
    if (
      !window.confirm(
        `Delete the partner record for "${name}"? This permanently removes their Aadhaar and bank details and cannot be undone.`
      )
    )
      return;
    setBusyId(id);
    try {
      await api.deletePartner(id);
      setPartners((prev) => prev.filter((p) => p.id !== id));
      toast({ title: 'Deleted', description: `"${name}" was removed.` });
    } catch (err) {
      toast({
        title: 'Delete failed',
        description: err.message || 'Please try again.',
        variant: 'destructive'
      });
    } finally {
      setBusyId(null);
    }
  };

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1500);
    } catch {
      toast({ title: 'Copy failed', variant: 'destructive' });
    }
  };

  const filtered = useMemo(() => {
    let list = partners;
    if (filter !== 'all') list = list.filter((p) => p.status === filter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        [p.fullName, p.email, p.phone, p.referralCode, p.city, p.state, p.pin, p.upiId]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q))
      );
    }
    return list;
  }, [partners, search, filter]);

  const counts = useMemo(
    () => ({
      all: partners.length,
      pending: partners.filter((p) => p.status === 'pending').length,
      verified: partners.filter((p) => p.status === 'verified').length,
      rejected: partners.filter((p) => p.status === 'rejected').length
    }),
    [partners]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const goToPage = (n) => {
    setPage(Math.min(Math.max(1, n), totalPages));
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Referral Partners — Admin · Web2Sales</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Referral Partners</h1>
            <p className="mt-1 text-sm text-slate-500">
              WPN applications from the public referral form. Aadhaar and account numbers are masked until you reveal them.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, phone, code..."
              className="pl-10 rounded-full"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {['all', 'pending', 'verified', 'rejected'].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  filter === key ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {key} ({counts[key]})
              </button>
            ))}
          </div>
        </div>

        {status === 'loading' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            Loading partners...
          </div>
        )}

        {(status === 'error' || (status === 'ready' && filtered.length === 0)) && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-14 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 mb-4">
              <Users className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {search || filter !== 'all'
                ? 'No partners match your filters'
                : 'No partner applications yet'}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {search || filter !== 'all'
                ? 'Try a different keyword or status.'
                : 'Applications from /referral-program will appear here.'}
            </p>
          </div>
        )}

        {status === 'ready' && filtered.length > 0 && (
          <div className="space-y-3">
            {paged.map((partner) => {
              const meta = STATUS[partner.status] || STATUS.pending;
              const StatusIcon = meta.icon;
              const details = revealed[partner.id];
              const busy = busyId === partner.id;
              return (
                <div
                  key={partner.id}
                  className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.15)] hover:border-primary/30 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${meta.cls}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {meta.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => copy(partner.referralCode, `code-${partner.id}`)}
                          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
                          title="Copy referral code"
                        >
                          {copiedKey === `code-${partner.id}` ? (
                            <Check className="h-3 w-3 text-emerald-600" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          {partner.referralCode}
                        </button>
                        <span className="text-[11px] text-slate-400">
                          {formatDateTime(partner.createdAt)}
                        </span>
                      </div>

                      <h3 className="font-semibold text-slate-900 leading-snug">
                        {partner.fullName}
                      </h3>

                      <div className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 text-xs text-slate-600">
                        <a
                          href={`mailto:${partner.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-primary truncate"
                        >
                          <Mail className="h-3 w-3 flex-shrink-0 text-slate-400" />
                          <span className="truncate">{partner.email}</span>
                        </a>
                        <a
                          href={`tel:+91${partner.phone}`}
                          className="inline-flex items-center gap-1.5 hover:text-primary"
                        >
                          <Phone className="h-3 w-3 flex-shrink-0 text-slate-400" />
                          +91 {partner.phone}
                        </a>
                        <span className="inline-flex items-start gap-1.5 sm:col-span-2">
                          <MapPin className="h-3 w-3 flex-shrink-0 text-slate-400 mt-0.5" />
                          <span>
                            {[partner.address1, partner.city, partner.state, partner.pin]
                              .filter(Boolean)
                              .join(', ')}
                          </span>
                        </span>
                      </div>

                      <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200/70 p-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 text-xs">
                        <div>
                          <span className="text-slate-500">UPI: </span>
                          <button
                            type="button"
                            onClick={() => copy(partner.upiId, `upi-${partner.id}`)}
                            className="font-mono font-medium text-slate-800 hover:text-primary inline-flex items-center gap-1"
                          >
                            {partner.upiId}
                            {copiedKey === `upi-${partner.id}` ? (
                              <Check className="h-3 w-3 text-emerald-600" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-40" />
                            )}
                          </button>
                        </div>
                        <div>
                          <span className="text-slate-500">IFSC: </span>
                          <span className="font-mono font-medium text-slate-800">
                            {partner.ifsc}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">A/C: </span>
                          <span className="font-mono font-medium text-slate-800">
                            {details ? details.bankAccount : `••••••${partner.bankAccountLast4}`}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">Aadhaar: </span>
                          <span className="font-mono font-medium text-slate-800">
                            {details ? details.aadhaar : `••••••••${partner.aadhaarLast4}`}
                          </span>
                        </div>
                        <div className="sm:col-span-2 pt-1 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => toggleReveal(partner.id)}
                            disabled={busy}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline disabled:opacity-50"
                          >
                            {busy ? (
                              <LoaderCircle className="h-3 w-3 animate-spin" />
                            ) : details ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                            {details ? 'Hide full numbers' : 'Reveal full numbers'}
                          </button>
                          <span className="text-[11px] text-slate-400">
                            Accepted agreement v{partner.agreementVersion} on{' '}
                            {formatDateTime(partner.acceptedAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex lg:flex-col items-center gap-2 flex-shrink-0">
                      {partner.status !== 'verified' && (
                        <Button
                          type="button"
                          onClick={() => changeStatus(partner.id, 'verified')}
                          disabled={busy}
                          className="h-9 rounded-full bg-emerald-600 hover:bg-emerald-700 px-4 text-xs font-semibold text-white disabled:opacity-50"
                        >
                          <BadgeCheck className="mr-1.5 h-3.5 w-3.5" />
                          Verify
                        </Button>
                      )}
                      {partner.status !== 'rejected' && (
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => changeStatus(partner.id, 'rejected')}
                          disabled={busy}
                          className="h-9 rounded-full border border-slate-300 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        >
                          Reject
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => onDelete(partner.id, partner.fullName)}
                        disabled={busy}
                        className="h-9 w-9 p-0 rounded-full text-slate-500 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onGo={goToPage}
              ariaLabel="Admin partners pagination"
              className="pt-4"
            />
          </div>
        )}
      </div>
    </>
  );
};

export default AdminPartnersPage;
