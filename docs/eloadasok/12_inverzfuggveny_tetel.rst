.. _eloadas-12:

12. előadás: Inverzfüggvény-tétel
==================================

Az előadás első részében azt vizsgáljuk, mikor invertálható
egy függvény lokálisan, és hogyan számítható ki a lokális
inverz deriváltja.

Az inverzfüggvény-tétel
-----------------------

.. admonition:: Tétel — inverzfüggvény-tétel

   Legyen

   .. math::

      f:I\to\mathbb R,
      \qquad
      u\in\operatorname{int}I,
      \qquad
      f\in\operatorname{Diff}(I).

   Tegyük fel, hogy :math:`f'` folytonos :math:`u`-ban és

   .. math::

      f'(u)\neq0.

   Ekkor létezik :math:`u`-nak olyan :math:`J\subseteq I`
   nyílt intervallumkörnyezete, amelyen :math:`f|_J`
   invertálható. A lokális inverz

   .. math::

      (f|_J)^{-1}:f(J)\to J

   deriválható :math:`f(u)`-ban, és

   .. math::

      \bigl((f|_J)^{-1}\bigr)'(f(u))
      =\frac1{f'(u)}.

Röviden ezt rendszerint

.. math::

   (f^{-1})'(f(u))=\frac1{f'(u)}

alakban írjuk; :math:`f^{-1}` itt a **lokális inverzt**
jelenti.

A lokális szigorú monotonitás
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Bizonyítás.** Az általánosság megszorítása nélkül tegyük
fel először, hogy

.. math::

   f'(u)>0.

Mivel :math:`u\in\operatorname{int}I`, választható olyan
:math:`\delta_0>0`, hogy
:math:`(u-\delta_0,u+\delta_0)\subseteq I`. Az :math:`f'`
függvény :math:`u`-beli folytonosságát az

.. math::

   \varepsilon=\frac{f'(u)}2

számmal alkalmazva kapunk olyan :math:`0<\delta\leq\delta_0`
számot, hogy

.. math::

   x\in(u-\delta,u+\delta)\cap\operatorname{Dom}(f')
   \quad\Longrightarrow\quad
   |f'(x)-f'(u)|<\frac{f'(u)}2.

Ezért ezen az intervallumon

.. math::

   f'(x)>f'(u)-\frac{f'(u)}2
        =\frac{f'(u)}2>0.

azaz a monotonitás analitikus jellemzése miatt :math:`f|_J` szigorúan monoton növekvő, :math:`f(u)` az :math:`f(J)` belső pontja.

Ha :math:`f'(u)<0`, ugyanez a gondolatmenet fordított
egyenlőtlenségekkel azt adja, hogy :math:`f|_J` szigorúan
monoton csökkenő.

A monoton inverz folytonossága
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Lemma

   Ha :math:`f:J\to\mathbb R` egy nyílt intervallumon
   szigorúan monoton növekvő, akkor

   .. math::

      f^{-1}:f(J)\to J

   folytonos.

**Bizonyítás.** Legyen :math:`x_0\in J` és
:math:`y_0=f(x_0)`. Mivel :math:`f` szigorúan monoton
növekvő, az :math:`f^{-1}` is szigorúan monoton növekvő.

Legyen :math:`\varepsilon>0`. Az :math:`\varepsilon` számot
szükség esetén csökkentve feltehető, hogy

.. math::

   x_1=x_0-\varepsilon\in J,
   \qquad
   x_2=x_0+\varepsilon\in J.

Jelöljük

.. math::

   y_1=f(x_1),
   \qquad
   y_0=f(x_0),
   \qquad
   y_2=f(x_2).

A szigorú monotonitás miatt

.. math::

   y_1<y_0<y_2.

Válasszuk

.. math::

   \eta=\min\{y_0-y_1,\,y_2-y_0\}>0.

Ha :math:`y\in f(J)` és :math:`|y-y_0|<\eta`, akkor
:math:`y_1<y<y_2`. Az inverz monotonitása miatt

.. math::

   x_0-\varepsilon=x_1
   <f^{-1}(y)
   <x_2=x_0+\varepsilon.

Vagyis

.. math::

   |f^{-1}(y)-f^{-1}(y_0)|<\varepsilon,

ami az :math:`f^{-1}` folytonosságát igazolja
:math:`y_0`-ban. Mivel :math:`x_0` tetszőleges volt, az
inverz az egész :math:`f(J)` halmazon folytonos.

Az inverz deriváltja Carathéodory-függvénnyel
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Térjünk vissza az inverzfüggvény-tételhez. Legyen

.. math::

   y_0=f(u),
   \qquad
   g=(f|_J)^{-1}.

A deriválhatóság Carathéodory-féle jellemzése szerint létezik
olyan, :math:`u`-ban folytonos :math:`C_u^f` függvény, hogy

.. math::

   f(x)-f(u)=C_u^f(x)(x-u),
   \qquad
   C_u^f(u)=f'(u)\neq0.

A :math:`J` intervallumot szükség esetén tovább szűkítve
feltehető, hogy :math:`C_u^f(x)\neq0` minden :math:`x\in J`
esetén. Helyettesítsük az azonosságba az :math:`x=g(y)`
kifejezést. Mivel

.. math::

   f(g(y))=y,
   \qquad
   g(y_0)=u,

azt kapjuk, hogy

.. math::

   y-y_0=C_u^f(g(y))\bigl(g(y)-g(y_0)\bigr).

Tehát

.. math::

   g(y)-g(y_0)
   =\frac1{C_u^f(g(y))}(y-y_0).

A lemma szerint :math:`g` folytonos :math:`y_0`-ban, ezért

.. math::

   C_{y_0}^g(y):=\frac1{C_u^f(g(y))}

szintén folytonos :math:`y_0`-ban. Az utolsó előtti azonosság
éppen :math:`g` Carathéodory-felbontása :math:`y_0`-ban.
Ezért :math:`g` deriválható :math:`y_0`-ban, és

.. math::

   g'(y_0)
   =C_{y_0}^g(y_0)
   =\frac1{C_u^f(g(y_0))}
   =\frac1{C_u^f(u)}
   =\frac1{f'(u)}.

Ezzel az inverzfüggvény-tételt bebizonyítottuk.


Alkalmazások
------------

Az :math:`\ln` deriváltja
~~~~~~~~~~~~~~~~~~~~~~~~~

Az

.. math::

   \exp:\mathbb R\to(0,+\infty),
   \qquad
   x\longmapsto e^x

függvény szigorúan monoton növekvő bijekció, inverze az

.. math::

   \ln:(0,+\infty)\to\mathbb R.

Legyen :math:`y>0`, és válasszuk az :math:`u=\ln y` pontot.
Ekkor

.. math::

   e^u=y,
   \qquad
   \exp'(u)=e^u=y\neq0.

Az exponenciális függvény deriváltja folytonos, ezért az
inverzfüggvény-tétel alkalmazható. Így

.. math::

   (\ln)'(y)
   =\frac1{\exp'(\ln y)}
   =\frac1{e^{\ln y}}
   =\frac1y.

Tehát

.. math::

   \boxed{(\ln x)'=\frac1x},
   \qquad x>0.


Az :math:`\arctan` deriváltja
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A tangens függvénynek az

.. math::

   I=\left(-\frac\pi2,\frac\pi2\right)

intervallumra való megszorítása szigorúan monoton növekvő
bijekció:

.. math::

   \tan:I\to\mathbb R.

Ennek inverze az

.. math::

   \arctan:\mathbb R\to I.

Legyen :math:`y\in\mathbb R`, és válasszuk az
:math:`u=\arctan y` pontot. Ekkor

.. math::

   \tan u=y.

A tangens deriváltja az :math:`I` intervallumon folytonos és
sohasem nulla:

.. math::

   \tan'(u)
   =\frac1{\cos^2u}
   =1+\tan^2u
   =1+y^2>0.

Az inverzfüggvény-tételből ezért

.. math::

   (\arctan)'(y)
   =\frac1{\tan'(\arctan y)}
   =\frac1{1+\tan^2(\arctan y)}
   =\frac1{1+y^2}.

Tehát

.. math::

   \boxed{(\arctan x)'=\frac1{1+x^2}},
   \qquad x\in\mathbb R.


Adósság: az exponenciális függvény deriválhatósága
--------------------------------------------------

Az :ref:`5. előadásban
<eloadas-05-valos-szamok-es-fuggvenyhatarertek>` megismertük
az exponenciális függvényre vonatkozó nevezetes határértéket:

.. math::

   \lim_{h\to0}\frac{e^h-1}{h}=1.

Ennek segítségével a különbségi hányados definíciójából
közvetlenül igazolható az exponenciális függvény
deriválhatósága. Legyen :math:`x\in\mathbb R` rögzített.
Ekkor

.. math::

   \begin{aligned}
   \exp'(x)
   &=\lim_{h\to0}\frac{e^{x+h}-e^x}{h}\\
   &=\lim_{h\to0}\frac{e^x e^h-e^x}{h}\\
   &=e^x\lim_{h\to0}\frac{e^h-1}{h}\\
   &=e^x.
   \end{aligned}

Tehát az exponenciális függvény minden valós pontban
deriválható, és

.. math::

   \boxed{(e^x)'=e^x}.

Mivel az exponenciális függvény folytonos, ebből az is
következik, hogy a deriváltja folytonos és sehol sem nulla.
Ezzel az :math:`\ln` deriváltjának levezetésénél használt
inverzfüggvény-tétel minden feltételét is igazoltuk.


Riemann-integrál
----------------

Az egyváltozós analízis két történeti alapproblémája az
érintőprobléma, amely a differenciálszámításhoz vezet, és a
**kvadratúraprobléma**, vagyis a görbe alatti terület
meghatározása. A Riemann-integrál ezt a területet egyre
finomabb téglalap-összegekkel ragadja meg.

Felosztás és Riemann-felosztás
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Definíció — felosztás

   Az :math:`[a,b]` intervallum egy **felosztása** olyan véges
   intervallumhalmaz, amely felírható

   .. math::

      \Phi
      =\{I_i=[x_{i-1},x_i]\mid i=1,\ldots,n\},

   ahol

   .. math::

      a=x_0<x_1<\cdots<x_n=b.

   Tehát a felosztás intervallumai együtt kiadják
   :math:`[a,b]`-t, és két különböző részintervallum belseje
   nem metszi egymást. Az :math:`[a,b]` összes felosztásának
   halmaza

   .. math::

      \mathrm P[a,b]
      :=\{\Phi\mid \Phi\text{ az }[a,b]\text{ felosztása}\}.

.. admonition:: Definíció — Riemann-felosztás

   Legyen :math:`\Phi\in\mathrm P[a,b]`. A :math:`\Phi`
   felosztáshoz tartozó **Riemann-felosztás** olyan
   :math:`\eta` kiválasztófüggvény, amelyre

   .. math::

      \eta:\Phi\to[a,b],
      \qquad
      \eta(I)\in I
      \quad\bigl(I\in\Phi\bigr).

   Mivel :math:`\operatorname{Dom}(\eta)=\Phi`, az
   :math:`\eta` függvény egyszerre őrzi a felosztást és az
   egyes részintervallumokban kiválasztott mintapontokat.

Az :math:`[a,b]` összes Riemann-felosztásának halmaza

.. math::

   \mathrm{RP}[a,b]
   :=
   \left\{
      \eta\ \middle|\
      \operatorname{Dom}(\eta)\in\mathrm P[a,b],
      \quad
      \forall I\in\operatorname{Dom}(\eta):
      \eta(I)\in I
   \right\}.

Egy Riemann-felosztás finomsága a benne szereplő
leghosszabb részintervallum hossza:

.. math::

   |\eta|
   :=\max_{I\in\operatorname{Dom}(\eta)}|I|,

ahol :math:`|I|` az :math:`I` intervallum hossza. A
:math:`\delta>0` finomságú, azaz :math:`\delta`-nál
finomabb Riemann-felosztások halmaza

.. math::

   \mathrm{RP}_{\delta}[a,b]
   :=
   \left\{
      \eta\in\mathrm{RP}[a,b]\ \middle|\ |\eta|<\delta
   \right\}.

.. raw:: html

   <figure class="l12-figure" data-l12-riemann>
     <svg viewBox="0 0 820 360" role="img" aria-label="Riemann-felosztás mintapontokkal és közelítő téglalapokkal"></svg>
     <div class="l12-controls">
       <label for="l12-riemann-n">Részintervallumok száma:
         <output data-l12-riemann-n-value>8</output>
       </label>
       <input id="l12-riemann-n" type="range" min="3" max="24" step="1" value="8" data-l12-riemann-n>
       <span data-l12-riemann-readout></span>
     </div>
     <figcaption>A Φ felosztás minden I részintervallumában η(I) a kiválasztott mintapont. A hozzá tartozó téglalap szélessége |I|, magassága f(η(I)).</figcaption>
   </figure>

Riemann-közelítő összeg
~~~~~~~~~~~~~~~~~~~~~~~

Az :math:`f:[a,b]\to\mathbb R` függvénynek az
:math:`\eta\in\mathrm{RP}[a,b]` Riemann-felosztáshoz
tartozó **Riemann-közelítő összege**

.. math::

   \sigma^f\eta
   :=
   \sum\limits_{I\in\operatorname{Dom}(\eta)}
   f\bigl(\eta(I)\bigr)\cdot |I|.

Itt :math:`I\in\operatorname{Dom}(\eta)=\Phi` a felosztás
egyik részintervalluma, :math:`|I|` pedig ennek az
intervallumnak a hossza. Minden összeadandó egy előjeles
téglalapterület: a szélessége :math:`|I|`, a magassága pedig
:math:`f(\eta(I))`.

.. admonition:: Definíció — Riemann-integrálhatóság

   Az :math:`f:[a,b]\to\mathbb R` függvény
   **Riemann-integrálható**, és Riemann-integrálja az
   :math:`A\in\mathbb R` szám, ha

   .. math::

      \forall\varepsilon>0\ \exists\delta>0\
      \forall\eta\in\mathrm{RP}_{\delta}[a,b]:
      \qquad
      \left|\sigma^f\eta-A\right|<\varepsilon.

Ha az integrál létezik, akkor egyértelmű. Jelölése

.. math::

   A=\int_a^b f
    =\int_a^b f(x)\,\mathrm dx.

Az :math:`[a,b]` intervallumon Riemann-integrálható
függvények halmazát :math:`\mathrm R[a,b]` jelöli. Az
integrál geometriailag az :math:`x` tengely fölötti és
alatti részek **előjeles területét** adja.

Ha :math:`f\in\mathrm R[a,b]`, akkor minden
részintervallumon is integrálható. Így értelmezhető az
:math:`a` pontban eltűnő **integrálfüggvény**:

.. math::

   F_a:[a,b]\to\mathbb R,
   \qquad
   F_a(x)=\int_a^x f(t)\,\mathrm dt.

A definíció szerinti példákat itt nem tárgyaljuk.


A határozott integrál néhány tulajdonsága
-----------------------------------------

A következőkben :math:`f` és :math:`g` minden szereplő
intervallumon Riemann-integrálható, és :math:`a<b`.

#. **Intervallum szerinti additivitás.** Ha
   :math:`a<b<c`, akkor

   .. math::

      \int_a^b f+\int_b^c f=\int_a^c f.

#. **Integrandus szerinti additivitás.**

   .. math::

      \int_a^b(f+g)
      =\int_a^b f+\int_a^b g.

#. **Integrandus szerinti monotonitás.** Ha
   :math:`f(x)\leq g(x)` minden :math:`x\in[a,b]` esetén,
   akkor

   .. math::

      \int_a^b f\leq\int_a^b g.

#. **Homogenitás.** Minden :math:`c\in\mathbb R` számra

   .. math::

      \int_a^b cf=c\int_a^b f.

#. **Abszolút becslés.**

   .. math::

      \left|\int_a^b f\right|
      \leq\int_a^b|f|.

#. **Triviális alsó és felső becslés.**

   .. math::

      (\inf_{[a,b]}f)(b-a)
      \leq\int_a^b f
      \leq(\sup_{[a,b]}f)(b-a).

#. **Eltolásinvariancia.** Minden :math:`c\in\mathbb R`
   esetén

   .. math::

      \int_{a+c}^{b+c}f(x-c)\,\mathrm dx
      =\int_a^b f(x)\,\mathrm dx.

Az additivitás és homogenitás együtt azt mondja, hogy az
integrál az integrandus lineáris függvénye.

.. raw:: html

   <figure class="l12-figure" data-l12-integral-properties>
     <svg viewBox="0 0 820 360" role="img" aria-label="Az intervallum szerinti additivitás és az integrandus szerinti monotonitás szemléltetése"></svg>
     <figcaption>Balra ugyanaz a terület két szomszédos intervallumra bomlik. Jobbra az f≤g pontonkénti egyenlőtlenség az integrálokra is öröklődik.</figcaption>
   </figure>


Az integrálfüggvény néhány tulajdonsága
---------------------------------------

Egy lépcsős függvény integrálfüggvénye
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Tekintsük az

.. math::

   f(x)=
   \begin{cases}
      1,&0\leq x<1,\\
      2,&1\leq x\leq2
   \end{cases}

függvényt. A :math:`0`-ban eltűnő integrálfüggvénye

.. math::

   F(x)=\int_0^x f(t)\,\mathrm dt
   =
   \begin{cases}
      x,&0\leq x<1,\\
      1+2(x-1)=2x-1,&1\leq x\leq2.
   \end{cases}

Az :math:`F` függvény folytonos, grafikonja törött vonal.
A töréspont kivételével deriválható, és

.. math::

   F'(x)=f(x)
   \qquad
   \bigl(x\in(0,1)\cup(1,2)\bigr).

Az intervallum két végpontjában ugyanez a megfelelő egyoldali
deriváltra igaz.
Az :math:`x=1` pontban :math:`f` ugrik, és :math:`F`
nem deriválható.

.. raw:: html

   <figure class="l12-figure" data-l12-step-integral>
     <svg viewBox="0 0 820 350" role="img" aria-label="Lépcsős függvény és folytonos töröttvonal alakú integrálfüggvénye"></svg>
     <figcaption>Az integrálás felhalmozza a területet: az integrálfüggvény meredeksége 1, majd 2. Az integrandus ugrásánál a törött vonalnak sarokpontja van.</figcaption>
   </figure>


A kalkulus fundamentális tétele I. (Barrow-tétel)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Tétel — az analízis első alaptétele (Barrow-tétel)

   Legyen :math:`f\in\mathrm R[a,b]`, és

   .. math::

      F(x)=\int_a^x f(t)\,\mathrm dt.

   Ha :math:`f` folytonos az :math:`x_0\in(a,b)` pontban,
   akkor :math:`F` deriválható :math:`x_0`-ban, és

   .. math::

      F'(x_0)=f(x_0).

   A végpontokban ugyanez a megfelelő egyoldali deriváltra
   igaz.

**Bizonyítás.** Valójában az egyszerű deriválhatóságnál
erősebb állítást, :math:`F` **szigorú deriválhatóságát**
igazoljuk az :math:`x_0` pontban. Ez azt jelenti, hogy

.. math::

   \begin{aligned}
   \forall\varepsilon>0\ \exists\delta>0\
   \forall x_1,x_2\in[a,b]:\quad&
   |x_1-x_0|<\delta,\quad |x_2-x_0|<\delta,\quad x_1\ne x_2\\
   &\Longrightarrow\
   \left|
      \frac{F(x_2)-F(x_1)}{x_2-x_1}-f(x_0)
   \right|<\varepsilon.
   \end{aligned}

Legyen :math:`\varepsilon>0`. Az :math:`f` függvény
:math:`x_0`-beli folytonossága miatt választható olyan
:math:`\delta>0`, hogy

.. math::

   |t-x_0|<\delta
   \quad\Longrightarrow\quad
   |f(t)-f(x_0)|<\frac{\varepsilon}{2}.

Vegyünk két különböző
:math:`x_1,x_2\in(x_0-\delta,x_0+\delta)\cap[a,b]` pontot.
A két pont szerepének felcserélésével feltehető, hogy
:math:`x_1<x_2`. Jelölje

.. math::

   m_{12}:=\inf_{t\in[x_1,x_2]}f(t),
   \qquad
   M_{12}:=\sup_{t\in[x_1,x_2]}f(t).

Mivel az :math:`[x_1,x_2]` intervallum minden pontja az
:math:`x_0` körüli választott környezetben van,

.. math::

   f(x_0)-\varepsilon
   <m_{12}\leq M_{12}
   <f(x_0)+\varepsilon,

sőt a két szélső eltérése :math:`f(x_0)`-tól legfeljebb
:math:`\varepsilon/2`. Az integrál alsó és felső becslése
ezért

.. math::

   \begin{aligned}
   m_{12}(x_2-x_1)
   &\leq \int_{x_1}^{x_2}f(t)\,\mathrm dt\\
   &=\int_a^{x_2}f(t)\,\mathrm dt
     -\int_a^{x_1}f(t)\,\mathrm dt\\
   &=F(x_2)-F(x_1)\\
   &\leq M_{12}(x_2-x_1).
   \end{aligned}

Mivel :math:`x_2-x_1>0`, oszthatunk vele. Így

.. math::

   m_{12}
   \leq
   \frac{\displaystyle\int_a^{x_2}f(t)\,\mathrm dt
         -\displaystyle\int_a^{x_1}f(t)\,\mathrm dt}
        {x_2-x_1}
   \leq M_{12},

tehát

.. math::

   \left|
      \frac{F(x_2)-F(x_1)}{x_2-x_1}-f(x_0)
   \right|
   \leq\frac{\varepsilon}{2}
   <\varepsilon.

Ez éppen :math:`F` szigorú deriválhatósága
:math:`x_0`-ban.

A :math:`f(x_1)`-gyel felírt, még közvetlenebb becslés is
adódik. Ugyanis

.. math::

   \begin{aligned}
   \left|
      \frac{\displaystyle\int_a^{x_2}f
            -\displaystyle\int_a^{x_1}f}
           {x_2-x_1}
      -f(x_1)
   \right|
   &\leq
   \left|
      \frac{F(x_2)-F(x_1)}{x_2-x_1}-f(x_0)
   \right|
   +|f(x_0)-f(x_1)|\\
   &<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}
   =\varepsilon.
   \end{aligned}

Végül az :math:`x_1=x_0` és :math:`x_2=x`
helyettesítéssel

.. math::

   \lim_{x\to x_0}
   \frac{F(x)-F(x_0)}{x-x_0}
   =f(x_0),

vagyis :math:`F'(x_0)=f(x_0)`.

.. raw:: html

   <figure class="l12-figure" data-l12-ftc>
     <svg viewBox="0 0 820 380" role="img" aria-label="Az integrálfüggvény szigorú deriválhatóságának kétpontos szemléltetése"></svg>
     <div class="l12-controls">
       <label for="l12-ftc-h">Az [x₁,x₂] intervallum hossza:
         <output data-l12-ftc-h-value>1,20</output>
       </label>
       <input id="l12-ftc-h" type="range" min="0.08" max="1.8" step="0.02" value="1.2" data-l12-ftc-h>
       <span data-l12-ftc-readout></span>
     </div>
     <figcaption>Amint x₁ és x₂ egyszerre tart x₀-hoz, az [x₁,x₂] intervallumon vett átlagmagasság f(x₀)-hoz tart. Ez a szigorú deriválhatóság geometriai tartalma.</figcaption>
   </figure>


Az integrálfüggvény Lipschitz-tulajdonsága
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A Riemann-integrálható függvény korlátos. Legyen

.. math::

   M=\sup_{t\in[a,b]}|f(t)|.

Ha :math:`x,y\in[a,b]`, akkor az intervallum szerinti
additivitás és az abszolút becslés miatt

.. math::

   \begin{aligned}
   |F(y)-F(x)|
   &=\left|\int_x^y f(t)\,\mathrm dt\right|\\
   &\leq\int_{\min\{x,y\}}^{\max\{x,y\}}|f(t)|\,\mathrm dt\\
   &\leq M|y-x|.
   \end{aligned}

Tehát az integrálfüggvény :math:`M`-Lipschitz-folytonos.
Különösen folytonos, még akkor is, ha az integrandusnak vannak
szakadásai.

.. raw:: html

   <figure class="l12-figure" data-l12-integral-lipschitz>
     <svg viewBox="0 0 820 350" role="img" aria-label="Az integrálfüggvény grafikonja Lipschitz-kúpba zárva"></svg>
     <figcaption>Ha |f|≤M, akkor az integrálfüggvény minden szelőjének meredeksége legfeljebb M abszolút értékben.</figcaption>
   </figure>


Alkalmazások az integrálfüggvény deriválására
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Ha :math:`f` folytonos, akkor az első alaptétel szerint

.. math::

   \left(\int_0^x f(t)\,\mathrm dt\right)'=f(x).

Ha a felső határ maga is függvény, akkor a láncszabályt is
alkalmazzuk. Például

.. math::

   \begin{aligned}
   \frac{\mathrm d}{\mathrm dx}
   \int_0^{\sin x}\sqrt{1+t^3}\,\mathrm dt
   &=\sqrt{1+\sin^3x}\,(\sin x)'\\
   &=\sqrt{1+\sin^3x}\cos x.
   \end{aligned}

Végül tekintsük a folytonosan kiegészített szinuszkardinális
függvényt és integrálfüggvényét:

.. math::

   s(t)=
   \begin{cases}
      \dfrac{\sin t}{t},&t\neq0,\\[4pt]
      1,&t=0,
   \end{cases}
   \qquad
   \operatorname{Si}(x)=\int_0^x s(t)\,\mathrm dt.

Az első alaptétel szerint

.. math::

   \operatorname{Si}'(x)=s(x).

Ezért :math:`\operatorname{Si}` növekszik ott, ahol
:math:`\sin x/x>0`, és csökken ott, ahol
:math:`\sin x/x<0`. A pozitív félegyenesen tehát felváltva
növekszik a

.. math::

   (2k\pi,(2k+1)\pi)

intervallumokon, és csökken a

.. math::

   ((2k+1)\pi,(2k+2)\pi)

intervallumokon, ahol :math:`k=0,1,2,\ldots`.

.. raw:: html

   <figure class="l12-figure" data-l12-sine-integral>
     <svg viewBox="0 0 820 390" role="img" aria-label="A szinuszkardinális függvény és a szinuszintegrál növekedési szakaszai"></svg>
     <figcaption>Az integrálfüggvény ott nő, ahol az integrandus pozitív, és ott csökken, ahol negatív. A szélsőértékhelyek a π pozitív egész többszöröseinél jelennek meg.</figcaption>
   </figure>


A Newton–Leibniz-tétel
----------------------

.. admonition:: Definíció — primitív függvény

   Az :math:`F:[a,b]\to\mathbb R` függvény az
   :math:`f:[a,b]\to\mathbb R` **primitív függvénye**, ha
   :math:`F` folytonos :math:`[a,b]`-n, deriválható
   :math:`(a,b)`-n, és

   .. math::

      F'(x)=f(x)
      \qquad(x\in(a,b)).

.. admonition:: Tétel — Newton–Leibniz-formula

   Legyen :math:`f\in\mathrm R[a,b]`, és tegyük fel, hogy
   létezik az :math:`f`-nek :math:`F` primitív függvénye.
   Ekkor

   .. math::

      \int_a^b f(x)\,\mathrm dx=F(b)-F(a).

**Bizonyítás.** Jelölje

.. math::

   u:=\int_a^b f(x)\,\mathrm dx,
   \qquad
   v:=F(b)-F(a).

Elegendő megmutatnunk, hogy minden :math:`\varepsilon>0`
esetén :math:`|u-v|<\varepsilon`. Ebből valóban
:math:`u=v` következik, hiszen :math:`u\ne v` esetén az
:math:`\varepsilon=|u-v|/2` választás ellentmondást adna.

Legyen tehát :math:`\varepsilon>0`. Az
:math:`f\in\mathrm R[a,b]` integrálhatósága miatt létezik
olyan :math:`\delta>0`, hogy

.. math::

   \left|u-
   \sum_{i=1}^{n}f(\eta_i)(x_i-x_{i-1})\right|
   <\varepsilon

minden olyan Riemann-felosztásra, amelyre

.. math::

   a=x_0<x_1<\cdots<x_n=b,
   \qquad
   \max_{1\leq i\leq n}(x_i-x_{i-1})<\delta,
   \qquad
   \eta_i\in[x_{i-1},x_i].

A Lagrange-féle középértéktételt az :math:`F` függvényre
minden :math:`[x_{i-1},x_i]` intervallumon külön alkalmazva kapunk
olyan :math:`\eta_i\in(x_{i-1},x_i)` pontot, amelyre

.. math::

   f(\eta_i)(x_i-x_{i-1})
   =F'(\eta_i)(x_i-x_{i-1})
   =F(x_i)-F(x_{i-1}).

Jelölje :math:`S` az így kapott integrálközelítő összeget. Ekkor

.. math::

   S=\sum_{i=1}^{n}f(\eta_i)(x_i-x_{i-1})
   =\sum_{i=1}^{n}\bigl(F(x_i)-F(x_{i-1})\bigr).

A teleszkopikus kiesés most valóban látható:

.. math::

   S=\bigl(F(x_1)-F(x_0)\bigr)
   +\bigl(F(x_2)-F(x_1)\bigr)+\cdots
   +\bigl(F(x_n)-F(x_{n-1})\bigr).

Az egymás melletti közbülső tagok páronként kiesnek, ezért

.. math::

   S=F(x_n)-F(x_0)=F(b)-F(a)=v.

Az integrálhatóság definícióját most erre a speciálisan
megválasztott Riemann-felosztásra alkalmazva

.. math::

   |u-v|=|u-S|<\varepsilon.

Mivel ez minden :math:`\varepsilon>0` esetén igaz,
:math:`u=v`, vagyis

.. math::

   \int_a^b f(x)\,\mathrm dx=F(b)-F(a).

.. raw:: html

   <figure class="l12-figure" data-l12-newton-leibniz>
     <svg viewBox="0 0 820 390" role="img" aria-label="A Lagrange-tétellel kiválasztott mintapontok és a teleszkopikus Newton–Leibniz-összeg"></svg>
     <figcaption>Minden [xᵢ₋₁,xᵢ] részintervallumon a Lagrange-tétel olyan ηᵢ pontot ad, ahol az érintő meredeksége megegyezik a végpontokat összekötő húr meredekségével. Ezért a Riemann-összeg tagjai rendre F(xᵢ)−F(xᵢ₋₁), amelyek teleszkopikusan F(b)−F(a)-ra egyszerűsödnek.</figcaption>
   </figure>

Improprius integrálok
---------------------

Az eddigi Riemann-integrál véges, zárt intervallumon értelmezett
korlátos függvényekre vonatkozott. Az improprius integrálban az
intervallum egyik végpontja lehet végtelen, vagy a függvény válhat
korlátlanná valamelyik végpont közelében.

.. admonition:: Definíció — lokális Riemann-integrálhatóság

   Legyen :math:`J\subseteq\mathbb R` intervallum. Az
   :math:`f:J\to\mathbb R` függvény **lokálisan
   Riemann-integrálható** a :math:`J` intervallumon, ha minden
   :math:`[\alpha,\beta]\subseteq J` kompakt részintervallumon

   .. math::

      f|_{[\alpha,\beta]}\in\mathrm R[\alpha,\beta].

   Ezt az :math:`f\in\mathrm R_{\mathrm{loc}}(J)` jelöléssel
   írjuk.

Vagyis lokálisan mindig létezik a szokásos Riemann-integrál;
probléma csak akkor keletkezhet, amikor a részintervallum valamelyik
kritikus végpont felé tart.

.. admonition:: Definíció — improprius integrál

   Legyen :math:`-\infty\leq a<b\leq+\infty`,
   :math:`f\in\mathrm R_{\mathrm{loc}}((a,b))`, és válasszunk
   egy :math:`c\in(a,b)` pontot. Ha mindkét határérték létezik
   és véges, akkor

   .. math::

      \int_a^b f(x)\,\mathrm dx
      :=
      \lim_{u\to a+}\int_u^c f(x)\,\mathrm dx
      +
      \lim_{v\to b-}\int_c^v f(x)\,\mathrm dx.

   Ekkor az improprius integrált **konvergensnek** nevezzük.
   Ha a két határérték közül legalább az egyik nem létezik vagy
   nem véges, akkor az integrál **divergens**.

Az érték nem függ a közbülső :math:`c` pont megválasztásától,
mert két különböző közbülső pont között közönséges Riemann-integrál
áll, és az integrál additív az intervallumokra nézve.

Az :math:`1/x` integrálja :math:`0` és :math:`1` között
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Az :math:`f(x)=1/x` függvény lokálisan Riemann-integrálható a
:math:`(0,1]` intervallumon. A :math:`0` közelében azonban
korlátlanná válik. A Newton–Leibniz-formulát minden rögzített
:math:`\varepsilon\in(0,1)` esetén alkalmazhatjuk:

.. math::

   \int_\varepsilon^1\frac{1}{x}\,\mathrm dx
   =\bigl[\ln x\bigr]_\varepsilon^1
   =-\ln\varepsilon.

Mivel

.. math::

   \lim_{\varepsilon\to0+}(-\ln\varepsilon)=+\infty,

ezért

.. math::

   \int_0^1\frac{1}{x}\,\mathrm dx

**divergens**. A :math:`+\infty` itt nem véges integrálérték,
hanem a divergencia irányát jelöli.

Az :math:`e^{-x}` integrálja a pozitív félegyenesen
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Az :math:`g(x)=e^{-x}` függvény minden :math:`[0,R]`
intervallumon Riemann-integrálható. A Newton–Leibniz-formula szerint

.. math::

   \int_0^R e^{-x}\,\mathrm dx
   =\bigl[-e^{-x}\bigr]_0^R
   =1-e^{-R}.

Ezért

.. math::

   \int_0^{+\infty}e^{-x}\,\mathrm dx
   =\lim_{R\to+\infty}(1-e^{-R})
   =1,

tehát az improprius integrál **konvergens**.

.. raw:: html

   <figure class="l12-figure" data-l12-improper>
     <svg viewBox="0 0 820 360" role="img" aria-label="A reciprokfüggvény divergens és az exponenciális függvény konvergens improprius integrálja"></svg>
     <div class="l12-controls">
       <label for="l12-improper-epsilon">Bal oldali levágás: ε =
         <output data-l12-improper-epsilon-value>0,25</output>
       </label>
       <input id="l12-improper-epsilon" type="range" min="0.10" max="0.50" step="0.01" value="0.25" data-l12-improper-epsilon>
       <label for="l12-improper-r">Jobb oldali levágás: R =
         <output data-l12-improper-r-value>4,0</output>
       </label>
       <input id="l12-improper-r" type="range" min="1" max="8" step="0.1" value="4" data-l12-improper-r>
       <span data-l12-improper-readout></span>
     </div>
     <figcaption>A bal oldali terület ε→0+ esetén korlátlanul nő; a jobb oldali terület R→+∞ esetén az 1 értékhez tart.</figcaption>
   </figure>
