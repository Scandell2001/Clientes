package app.web;
import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import java.util.Arrays;

/** Abre la app de clientes a pantalla completa. */
public class Principal extends Activity {
  static final String SITIO = "https://scandell2001.github.io";
  static final String INICIO = SITIO + "/Clientes/";
  private WebView web;
  private ValueCallback<Uri[]> archivos;
  static volatile boolean visible = false;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    final Thread.UncaughtExceptionHandler antes = Thread.getDefaultUncaughtExceptionHandler();
    Thread.setDefaultUncaughtExceptionHandler((t, e) -> {
      try { java.io.StringWriter w = new java.io.StringWriter(); e.printStackTrace(new java.io.PrintWriter(w)); getSharedPreferences("avisos", 0).edit().putString("error", w.toString()).putBoolean("on", false).commit(); } catch (Throwable x) { }
      if (antes != null) antes.uncaughtException(t, e);
    });
    String err = getSharedPreferences("avisos", 0).getString("error", "");
    if (!err.isEmpty()) {
      getSharedPreferences("avisos", 0).edit().remove("error").apply();
      new android.app.AlertDialog.Builder(this).setTitle("Avisos: hubo un fallo").setMessage("Se apagaron los avisos. Mándale una captura de esto al programador:\n\n" + err.substring(0, Math.min(err.length(), 700))).setPositiveButton("Cerrar", null).show();
    }
    web = new WebView(this); setContentView(web);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    web.addJavascriptInterface(new Puente(), "Nativo");
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
        if (nuestra(r.getUrl())) return false;
        fuera(r.getUrl()); return true;
      }
      @Override public void onReceivedError(WebView w, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) sinRed(); }
      @Override public boolean onRenderProcessGone(WebView w, RenderProcessGoneDetail d) { recreate(); return true; }
    });
    s.setSupportMultipleWindows(true); s.setJavaScriptCanOpenWindowsAutomatically(true);
    web.setWebChromeClient(new WebChromeClient() {
      /** window.open y enlaces con target=_blank: se abren fuera (WhatsApp, otras webs) o aquí si son de la tienda. */
      @Override public boolean onCreateWindow(WebView w, boolean dialog, boolean gesto, android.os.Message m) {
        final WebView t = new WebView(Principal.this);
        t.setWebViewClient(new WebViewClient() {
          private void ir(Uri u) { if (nuestra(u)) web.loadUrl(u.toString()); else fuera(u); t.destroy(); }
          @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { ir(r.getUrl()); return true; }
          @Override public void onPageStarted(WebView v, String url, android.graphics.Bitmap b) { if (url != null && !"about:blank".equals(url)) ir(Uri.parse(url)); }
        });
        ((WebView.WebViewTransport) m.obj).setWebView(t); m.sendToTarget();
        return true;
      }
      @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (archivos != null) archivos.onReceiveValue(null);
        archivos = cb;
        try { startActivityForResult(p.createIntent(), 7); }
        catch (ActivityNotFoundException x) { archivos = null; return false; }
        return true;
      }
    });
    web.loadUrl(destino(getIntent()));
  }
  private String destino(Intent i) { String ir = i == null ? null : i.getStringExtra("ir"); String n = i == null ? null : i.getStringExtra("n"); return INICIO + (n != null && !n.isEmpty() ? "?n=" + Uri.encode(n) : "") + (ir != null && ir.matches("#[a-z]+") ? ir : ""); }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); if (web != null) web.loadUrl(destino(i)); }
  @Override public void onRequestPermissionsResult(int q, String[] p, int[] r) {
    if (q == 9) { Revisa.poner(this, r.length > 0 && r[0] == android.content.pm.PackageManager.PERMISSION_GRANTED); }
  }
  @Override protected void onActivityResult(int q, int r, Intent d) {
    if (q == 7 && archivos != null) { archivos.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(r, d)); archivos = null; }
    else super.onActivityResult(q, r, d);
  }
  private static boolean nuestra(Uri u) { return "https".equals(u.getScheme()) && Uri.parse(SITIO).getHost().equals(u.getHost()) && String.valueOf(u.getPath()).startsWith("/Clientes"); }
  /** Llamadas, SMS, WhatsApp y otras webs se abren en su propia app. */
  private void fuera(Uri u) {
    String e = String.valueOf(u.getScheme());
    if (!Arrays.asList("tel", "sms", "smsto", "mailto", "https", "whatsapp").contains(e)) return;
    try { startActivity(new Intent("tel".equals(e) ? Intent.ACTION_DIAL : ("https".equals(e) || "whatsapp".equals(e)) ? Intent.ACTION_VIEW : Intent.ACTION_SENDTO, u)); }
    catch (ActivityNotFoundException x) { }
  }
  private void sinRed() {
    web.loadDataWithBaseURL(null, "<meta name=viewport content='width=device-width'><body style='font:18px sans-serif;padding:24px'><h2>No hay internet</h2><p>Revisa la conexión.</p><button onclick='Nativo.recarga()' style='font-size:20px;width:100%;padding:18px'>Intentar otra vez</button>", "text/html", "utf-8", null);
  }
  @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }
  @Override protected void onResume() { super.onResume(); visible = true; Revisa.asegurar(this); web.onResume(); }
  @Override protected void onPause() { visible = false; web.onPause(); super.onPause(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

  /** Funciones que la web puede llamar como Nativo.algo(). */
  final class Puente {
    @JavascriptInterface public int version() { return 4; }
    /** "si": avisos activos; "permiso": los quiere pero Android no los deja; "no": apagados. */
    @JavascriptInterface public String estado() {
      if (!Revisa.activo(Principal.this)) return "no";
      if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) return "permiso";
      return "si";
    }
    @JavascriptInterface public void activar() { runOnUiThread(() -> {
      if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 9);
      else Revisa.poner(Principal.this, true);
    }); }
    /** La app web dice cómo se llama la tienda que te atiende, su color y su logo (para los avisos). */
    @JavascriptInterface public void marca(String nombre, String color, String icono) {
      if (nombre == null || icono == null || color == null) return;
      getSharedPreferences("avisos", 0).edit().putString("marca_nombre", nombre.substring(0, Math.min(nombre.length(), 60))).putString("marca_color", color.matches("#[0-9a-fA-F]{6}") ? color : "").putString("marca_icono", icono.startsWith("https://") && icono.length() < 400 ? icono : "").apply();
    }
    @JavascriptInterface public String ultima() { return Revisa.resumen(Principal.this); }
    /** La web avisa de una novedad aunque la app esté abierta: sale en la barra del teléfono si los avisos están activos. */
    @JavascriptInterface public void aviso(String titulo, String texto) {
      if (!Revisa.activo(Principal.this)) return;
      if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) return;
      Revisa.mostrar(Principal.this, "", (titulo == null ? "" : titulo) + (texto != null && !texto.isEmpty() ? "\n" + texto : ""));
    }
    /** Muestra una notificación de prueba ahora mismo. */
    @JavascriptInterface public void probar() { Revisa.mostrar(Principal.this, "", "Prueba de aviso: si ves esto, las notificaciones funcionan ✔"); }
    /** Hace una revisión sin esperar. */
    @JavascriptInterface public void revisarYa() { Revisa.ahora(Principal.this); }
    @JavascriptInterface public void apagar() { Revisa.poner(Principal.this, false); }
    /** Abre la pantalla de Android donde se quita el límite de batería. */
    @JavascriptInterface public void bateria() { runOnUiThread(() -> { try { startActivity(new Intent(android.provider.Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)); } catch (Exception x) { } }); }
    @JavascriptInterface public void recarga() { runOnUiThread(() -> web.loadUrl(INICIO)); }
  }
}
