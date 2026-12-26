# Floating-Scroller
![Icon](icons/icon_on_128.png)  
*Floating Scroller for the Website, better for E-Ink devices.*  

## Demo

### Normal Style
![Demo](README.md.d/Demo_261220.gif)  

### E-Ink Style (Default)
![E-Ink Demo](README.md.d/Demo_Eink_261220.gif)  

## Install

*   **Firefox** : Avaliable on [Firefox Add-Ons](https://addons.mozilla.org/zh-TW/firefox/addon/floating-scroller/) now:   
*   **Chrome/Edge/Vivaldi...** : Use "Load unpacked" to load on Vivaldi Android, or drag the .crx on the release page to install on PC.

## Usage

1.  Click the Extension Icon to Hide/Unhide the panel.
2.  Drag the three-dot knob to drag the panel up and down.
3.  Scroll the page up or down by simply clicking the buttons on the panel!  
    Button's function:
    1.  Go To Top
    2.  Scroll Up
    3.  Scroll Down
    4.  Go To Bottom
3.  You can open the Extension's config page to adjust some parameters!

## Config Page

![Config Page](README.md.d/Config.png)  

1.  **Panel Side** : Adjust the panel's side to stick on (Left/Right)
2.  **Panel Style** : The panel's style (E-Ink/Normal)
3.  **Opacity** : Adjust the panel's opacity (Icon's opacity when E-Ink style)
4.  **Button Size** : Adjust the button size (pixels)
5.  **Scroll Ratio** : Scrolls which amount of the screen (percentage of the screen)
6.  **Smooth Scrolling** : Introduce the animation or not when doing the scroll (Turning it off on E-Ink display is recommended)

## Known Problems

1.  (Fixed in v1.0.3) The panel offset on Firefox after zooming up the page, needs to click on the blank of the page to restore the position.  
    ![Panel Offset Problem](README.md.d/Problem_Firefox_261220.gif)
2.  Cannot scroll to the actual page top and bottom after zooming up on the mobile device. (Seems like related by `visualViewport`'s `offsetTop` value)

## Credits of the SVG icons

```
# Double up by bytedance
Source: https://www.svgrepo.com/svg/387410/double-up/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Arrow up by bytedance
Source: https://www.svgrepo.com/svg/386899/arrow-up/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Arrow down by bytedance
Source: https://www.svgrepo.com/svg/386891/arrow-down/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Double down by bytedance
Source: https://www.svgrepo.com/svg/387406/double-down/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Dots horizontal by Dazzle UI
Source: https://www.svgrepo.com/svg/532939/dots-horizontal/
License: CC Attribution — https://www.svgrepo.com/page/licensing/#CC%20Attribution
Author/source link: https://dazzleui.gumroad.com/l/dazzleiconsfree
```