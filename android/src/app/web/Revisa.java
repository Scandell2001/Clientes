package app.web;
import android.app.*;
import android.app.job.*;
import android.content.*;
import android.os.*;
import android.webkit.*;

/** Cada pocos minutos abre la app sin pantalla, mira si hay novedades y las muestra como avisos del teléfono. */
public class Revisa extends JobService {
  static final int TAREA = 1;
  static final String CANAL = "avisos";
  private WebView web;
  private JobParameters pj;
  private final Handler h = new Handler(Looper.getMainLooper());
  private final Runnable limite = () -> fin();

  static boolean activo(Context c) { return c.getSharedPreferences("avisos", 0).getBoolean("on", false); }
  static void poner(Context c, boolean on) {
    try {
      JobScheduler js = (JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE);
      if (on) programar(c); else js.cancel(TAREA);
      c.getSharedPreferences("avisos", 0).edit().putBoolean("on", on).apply();
    } catch (Throwable x) { falla(c, x); }
  }
  /** Guarda el motivo del fallo para enseñárselo al abrir la app, en vez de cerrarla. */
  static void falla(Context c, Throwable x) {
    try {
      java.io.StringWriter w = new java.io.StringWriter(); x.printStackTrace(new java.io.PrintWriter(w));
      c.getSharedPreferences("avisos", 0).edit().putBoolean("on", false).putString("error", w.toString()).apply();
    } catch (Throwable y) { }
  }
  /** Próxima revisión: entre 5 y 15 minutos, con internet; sobrevive a reinicios. */
  static void programar(Context c) {
    try { programar0(c); } catch (Throwable x) { falla(c, x); }
  }
  private static void programar0(Context c) {
    JobScheduler js = (JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE);
    js.schedule(new JobInfo.Builder(TAREA, new ComponentName(c, Revisa.class))
      .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setMinimumLatency(5 * 60000L).setOverrideDeadline(15 * 60000L).setPersisted(true).build());
  }
  static void asegurar(Context c) {
    try {
      if (!activo(c)) return;
      JobScheduler js = (JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE);
      if (js.getPendingJob(TAREA) == null) programar(c);
    } catch (Throwable x) { falla(c, x); }
  }

  @Override public boolean onStartJob(JobParameters p) {
    if (!activo(this)) return false;
    if (Principal.visible) { programar(this); return false; }
    pj = p;
    h.post(() -> { try { abrir(); } catch (Throwable x) { falla(this, x); fin(); } });
    h.postDelayed(limite, 45000);
    return true;
  }
  private void abrir() {
    web = new WebView(getApplicationContext());
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    web.addJavascriptInterface(new Puente(), "Nativo");
    web.setWebViewClient(new WebViewClient() {
      @Override public void onReceivedError(WebView w, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) h.post(() -> fin()); }
    });
    web.loadUrl(Principal.INICIO + "?bg=1");
  }
  @Override public boolean onStopJob(JobParameters p) { pj = null; try { cerrar(); } catch (Throwable x) { } return false; }

  private void cerrar() {
    h.removeCallbacks(limite);
    if (web != null) { web.destroy(); web = null; }
  }
  private void fin() {
    if (pj == null) return;
    JobParameters p = pj; pj = null;
    try { cerrar(); } catch (Throwable x) { }
    jobFinished(p, false);
    programar(this);
  }

  final class Puente {
    @JavascriptInterface public int version() { return 2; }
    @JavascriptInterface public void recarga() { }
    @JavascriptInterface public void aviso(String titulo, String texto) { mostrar(Revisa.this, titulo, texto); }
    @JavascriptInterface public void listo() { h.post(() -> fin()); }
  }

  static void mostrar(Context c, String titulo, String texto) {
    NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(new NotificationChannel(CANAL, "Avisos de la tienda", NotificationManager.IMPORTANCE_DEFAULT));
    PendingIntent pi = PendingIntent.getActivity(c, 0, new Intent(c, Principal.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP).putExtra("ir", "#novedades"), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CANAL) : new Notification.Builder(c);
    b.setSmallIcon(R.drawable.campana).setContentTitle(titulo == null || titulo.isEmpty() ? "Scandell's Store" : titulo)
      .setContentIntent(pi).setAutoCancel(true);
    if (texto != null && !texto.isEmpty()) b.setContentText(texto).setStyle(new Notification.BigTextStyle().bigText(texto));
    nm.notify((int) (System.nanoTime() & 0x7fffffff), b.build());
  }
}
