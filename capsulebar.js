// @param: switch | showPercent | 显示电池百分比 | true
// @param: slider | offsetX | 水平偏移 | 0 | -40-40
(() => {
  log("CapsuleBar 0.2.0 starting");
  var app = r_msg2(r_class("UIApplication"), "sharedApplication");
  var win = r_msg2(app, "keyWindow");
  if (!win) { log("CapsuleBar: no keyWindow"); return; }
  var UIColor = r_class("UIColor");
  var bg = r_msg2(UIColor, "colorWithWhite:alpha:", 0.0, 0.55);
  var UIView = r_class("UIView");
  var v = r_msg2(r_msg2(UIView, "alloc"), "init");
  r_msg2(v, "setBackgroundColor:", bg);
  var layer = r_msg2(v, "layer");
  r_msg2(layer, "setCornerRadius:", 12.0);
  r_msg2(layer, "setMasksToBounds:", true);
  var UILabel = r_class("UILabel");
  var lbl = r_msg2(r_msg2(UILabel, "alloc"), "init");
  r_msg2(lbl, "setText:", r_nsstr("●●●○ ●●●● 75%"));
  r_msg2(lbl, "setTextColor:", r_msg2(UIColor, "whiteColor"));
  r_msg2(v, "addSubview:", lbl);
  r_msg2(win, "addSubview:", v);
  log("CapsuleBar: capsule added to keyWindow");
})();
