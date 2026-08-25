import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { CheckCircle2, LogOut, QrCode, ShieldCheck, XCircle } from "lucide-react";
import { ApiUser, authApi, getCurrentUser, guardApi } from "../services/api";

export default function VerifyPass() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get("token") || "";
  const [qrToken, setQrToken] = useState(tokenFromUrl);
  const [result, setResult] = useState<{ success: boolean; message: string; visitor?: Record<string, string> } | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [currentUser, setCurrentUser] = useState<ApiUser | null>(() => getCurrentUser());
  const [isCheckingUser, setIsCheckingUser] = useState(Boolean(localStorage.getItem("accessToken")));

  useEffect(() => {
    if (!localStorage.getItem("accessToken")) {
      setIsCheckingUser(false);
      return;
    }

    authApi
      .me()
      .then(setCurrentUser)
      .catch(() => setCurrentUser(null))
      .finally(() => setIsCheckingUser(false));
  }, []);

  const canScan = useMemo(() => currentUser?.role === "GUARD" || currentUser?.role === "ADMIN", [currentUser]);

  const scanPass = async () => {
    if (!qrToken.trim()) {
      setResult({ success: false, message: "QR token is required." });
      return;
    }

    try {
      setIsScanning(true);
      const data = await guardApi.scan(qrToken);
      setResult({ success: true, message: data.message || "Entry granted.", visitor: data.visitor });
    } catch (error: any) {
      setResult({
        success: false,
        message: error?.response?.data?.message || "QR verification failed.",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const logout = async () => {
    await authApi.logout();
    setCurrentUser(null);
    navigate("/signin", { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16 text-slate-950">
      <section className="w-full max-w-xl rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
              <QrCode size={26} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-sky-700">Gate verification</p>
              <h1 className="text-2xl font-black tracking-tight">Scan QR pass</h1>
            </div>
          </div>
          {currentUser && (
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm font-bold text-rose-700 transition hover:bg-rose-50"
            >
              <LogOut size={15} />
              Logout
            </button>
          )}
        </div>

        {!isCheckingUser && !canScan && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
            Sign in as a guard to validate QR passes. Admin users can test this screen too.
            <Link to="/signin" className="ml-2 font-black text-amber-950 underline">
              Login
            </Link>
          </div>
        )}

        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-500">QR token, pass ID, or URL</span>
          <input
            value={qrToken}
            onChange={(event) => setQrToken(event.target.value)}
            placeholder="Paste QR token, pass ID, or full verify URL"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:bg-white"
          />
        </label>

        <button
          onClick={scanPass}
          disabled={isCheckingUser || !canScan || isScanning}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ShieldCheck size={16} />
          {isCheckingUser ? "Checking sign in..." : isScanning ? "Verifying..." : "Verify pass"}
        </button>

        {result && (
          <div className={`mt-6 rounded-lg border p-4 ${result.success ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800"}`}>
            <div className="mb-2 flex items-center gap-2 font-black">
              {result.success ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              {result.message}
            </div>
            {result.visitor && (
              <div className="mt-3 grid gap-1 text-sm">
                {Object.entries(result.visitor).map(([key, value]) => (
                  <p key={key}>
                    <span className="font-bold capitalize">{key}: </span>
                    {value}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}

        <Link to="/" className="mt-6 inline-block text-sm font-bold text-sky-700 hover:underline">
          Back to home
        </Link>
      </section>
    </main>
  );
}
