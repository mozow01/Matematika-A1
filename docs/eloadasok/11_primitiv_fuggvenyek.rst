.. _eloadas-11:

11. előadás: Primitív függvények
=================================

A deriválás lokális művelet: egy adott függvényből képezzük a
deriváltját. Most a fordított kérdést tesszük fel: egy adott
:math:`f` függvényhez keresünk olyan :math:`F` függvényt,
amelyre :math:`F'=f`.

Primitív függvény
-----------------

.. admonition:: Definíció — primitív függvény zárt intervallumon

   Legyen :math:`f:[a,b]\to\mathbb R`. Az
   :math:`F:[a,b]\to\mathbb R` függvény az :math:`f`
   **primitív függvénye** az :math:`[a,b]` intervallumon, ha

   #. :math:`F` folytonos az egész :math:`[a,b]`
      intervallumon — tehát a két végpontban is;
   #. :math:`F` deriválható az :math:`(a,b)` belső
      intervallumon;
   #. minden :math:`x\in(a,b)` esetén

      .. math::

         F'(x)=f(x).

Ha :math:`F` egy primitív függvény, akkor az összes primitív
függvényt a **határozatlan integrál**

.. math::

   \int f(x)\,\mathrm dx=F(x)+C,
   \qquad C\in\mathbb R

jelöléssel írjuk. A :math:`C` nem rögzített szám: a
primitív függvények teljes, konstanssal eltolt családját
jelöli.

.. raw:: html

   <figure class="l11-figure" data-l11-primitive-family>
     <svg viewBox="0 0 820 380" role="img" aria-label="Ugyanannak a függvénynek konstansban különböző primitív függvényei"></svg>
     <div class="l11-controls">
       <label for="l11-constant">Az additív konstans: C =
         <output data-l11-constant-value>0,0</output>
       </label>
       <input id="l11-constant" type="range" min="-1.5" max="1.5" step="0.1" value="0" data-l11-constant>
       <span data-l11-constant-readout></span>
     </div>
     <figcaption>A konstans változtatása csak függőlegesen tolja el a primitív függvény grafikonját; a meredekség, vagyis a derivált változatlan.</figcaption>
   </figure>


A primitív függvények egyértelműsége
------------------------------------

.. admonition:: Tétel — a primitív függvények konstansban különböznek

   Legyen :math:`F` és :math:`G` ugyanannak az
   :math:`f:[a,b]\to\mathbb R` függvénynek két primitív
   függvénye. Ekkor létezik olyan :math:`C\in\mathbb R`,
   hogy

   .. math::

      F(x)=G(x)+C
      \qquad(x\in[a,b]).

**Bizonyítás.** Legyen :math:`H:=F-G`. A :math:`H`
függvény folytonos :math:`[a,b]`-n, deriválható
:math:`(a,b)`-n, és

.. math::

   H'(x)=F'(x)-G'(x)=f(x)-f(x)=0.

Vegyünk tetszőleges :math:`s<t` pontokat az
:math:`[a,b]` intervallumból. A Lagrange-féle
középértéktétel szerint van olyan :math:`\xi\in(s,t)`,
amelyre

.. math::

   H(t)-H(s)=H'(\xi)(t-s)=0.

Tehát :math:`H(t)=H(s)` bármely két pontra, vagyis
:math:`H` konstans. Így :math:`F-G=C`. Fordítva
:math:`F+C` deriváltja ugyanúgy :math:`f`, tehát valóban
minden konstans eltolt is primitív függvény.

Alapintegrálok
--------------

Az alapintegrálok táblázata a deriválási táblázat jobbról
balra olvasva. Minden sorban :math:`C\in\mathbb R`
tetszőleges konstans.
A feltételoszlopban :math:`I` azt az intervallumot jelöli,
amelyen a primitív függvényt keressük.

.. rst-class:: l11-integral-table

.. list-table:: Alapintegrálok
   :header-rows: 1
   :widths: 30 38 32

   * - Integrandus
     - Határozatlan integrál
     - Feltétel
   * - :math:`x^\alpha`
     - :math:`\displaystyle\frac{x^{\alpha+1}}{\alpha+1}+C`
     - :math:`\alpha\in\mathbb R`, :math:`\alpha\neq-1`
   * - :math:`e^x`
     - :math:`e^x+C`
     - :math:`x\in\mathbb R`
   * - :math:`\displaystyle\frac1x`
     - :math:`\ln|x|+C`
     - :math:`0\notin I`
   * - :math:`\sin x`
     - :math:`-\cos x+C`
     - :math:`x\in\mathbb R`
   * - :math:`\cos x`
     - :math:`\sin x+C`
     - :math:`x\in\mathbb R`
   * - :math:`\displaystyle\frac1{\cos^2x}`
     - :math:`\tan x+C`
     - :math:`\cos x\neq0` az intervallumon
   * - :math:`\displaystyle\frac1{1+x^2}`
     - :math:`\arctan x+C`
     - :math:`x\in\mathbb R`
   * - :math:`\operatorname{sh}x`
     - :math:`\operatorname{ch}x+C`
     - :math:`x\in\mathbb R`
   * - :math:`\operatorname{ch}x`
     - :math:`\operatorname{sh}x+C`
     - :math:`x\in\mathbb R`

Például a harmadik sort az

.. math::

   \frac{\mathrm d}{\mathrm dx}\ln|x|=\frac1x
   \qquad(x\neq0)

azonosság, a hetedik sort pedig az inverzfüggvény-tételből adódó

.. math::

   (\arctan x)'=\frac1{1+x^2}

képlet adja.


Primitív függvény képzése lineáris műveletekkel
------------------------------------------------

.. admonition:: Tétel — linearitás

   Ha :math:`F` primitív függvénye :math:`f`-nek,
   :math:`G` primitív függvénye :math:`g`-nek, valamint
   :math:`\alpha,\beta\in\mathbb R`, akkor

   .. math::

      \alpha F+\beta G

   primitív függvénye az :math:`\alpha f+\beta g`
   függvénynek.

**Bizonyítás.** A deriválás linearitása miatt

.. math::

   (\alpha F+\beta G)'
   =\alpha F'+\beta G'
   =\alpha f+\beta g.

A határozatlan integrál jelölésével:

.. math::

   \int\bigl(\alpha f(x)+\beta g(x)\bigr)\,\mathrm dx
   =\alpha F(x)+\beta G(x)+C.

Például

.. math::

   \int\bigl(3x^2-2\cos x\bigr)\,\mathrm dx
   =x^3-2\sin x+C.

Helyettesítéses integrálás
--------------------------

A helyettesítéses integrálás a láncszabály visszafelé
olvasása.

.. admonition:: Tétel — helyettesítéses integrálás

   Legyen :math:`F` az :math:`f` primitív függvénye, és
   legyen :math:`g` deriválható úgy, hogy :math:`g(x)` az
   :math:`f` értelmezési tartományába essen. Ekkor

   .. math::

      \boxed{
      \int f\bigl(g(x)\bigr)g'(x)\,\mathrm dx
      =F\bigl(g(x)\bigr)+C
      }.

**Bizonyítás.** A láncszabály szerint

.. math::

   \bigl(F(g(x))\bigr)'
   =F'(g(x))g'(x)
   =f(g(x))g'(x).

Tehát :math:`F\circ g` pontosan a
:math:`(f\circ g)\,g'` függvény egyik primitív függvénye.

.. raw:: html

   <figure class="l11-figure" data-l11-substitution>
     <svg viewBox="0 0 820 300" role="img" aria-label="A helyettesítéses integrálás mint a láncszabály megfordítása"></svg>
     <figcaption>Az x pontot előbb g viszi az u=g(x) pontba, majd F az F(g(x)) értékbe. Deriváláskor a két lépés szorzattá válik: (F∘g)'=(F'∘g)g'.</figcaption>
   </figure>

**Példa.** Mivel :math:`(\sin u)'=\cos u`, ezért

.. math::

   \int 2x\cos(x^2)\,\mathrm dx
   =\sin(x^2)+C.


Parciális integrálás
--------------------

A parciális integrálás a szorzatszabály visszafelé olvasása.

.. admonition:: Tétel — parciális integrálás

   Legyen :math:`F'=f` és :math:`G'=g` ugyanazon az
   intervallumon. Ekkor

   .. math::

      \boxed{
      \int F(x)g(x)\,\mathrm dx
      =F(x)G(x)-\int f(x)G(x)\,\mathrm dx
      }.

**Bizonyítás.** A szorzatszabályból

.. math::

   (FG)'=F'G+FG'=fG+Fg.

Ez azt jelenti, hogy :math:`FG` az :math:`fG+Fg`
primitív függvénye. A linearitás miatt

.. math::

   FG=\int fG+\int Fg,

amiből az :math:`\int fG` tagot a másik oldalra rendezve

.. math::

   \int Fg=FG-\int fG

adódik. Az additív konstans mindkét határozatlan integrál
jelölésében benne van.

.. raw:: html

   <figure class="l11-figure" data-l11-parts>
     <svg viewBox="0 0 820 300" role="img" aria-label="A parciális integrálás levezetése a szorzatszabályból"></svg>
     <figcaption>A szorzat deriváltja két tagra bomlik. A parciális integrálás ugyanezt az azonosságot rendezi át az egyik primitív függvény kifejezésére.</figcaption>
   </figure>

**Példa.** Válasszuk :math:`F(x)=x` és
:math:`g(x)=e^x` függvényeket. Ekkor :math:`f(x)=1`,
:math:`G(x)=e^x`, ezért

.. math::

   \int xe^x\,\mathrm dx
   =xe^x-\int e^x\,\mathrm dx
   =(x-1)e^x+C.

