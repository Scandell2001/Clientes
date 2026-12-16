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

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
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
    web.loadUrl(INICIO);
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
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onPause() { web.onPause(); super.onPause(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

  /** Funciones que la web puede llamar como Nativo.algo(). */
  final class Puente {
    @JavascriptInterface public int version() { return 1; }
    @JavascriptInterface public void recarga() { runOnUiThread(() -> web.loadUrl(INICIO)); }
  }
}
