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

Legyen :math:`J=(u-\delta,u+\delta)`. Ha :math:`x_1<x_2`
a :math:`J` két pontja, akkor a Lagrange-féle
középértéktétel szerint van olyan :math:`\xi\in(x_1,x_2)`,
amelyre

.. math::

   f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)>0.

Tehát :math:`f|_J` szigorúan monoton növekvő, ezért
egy-egyértelmű, vagyis invertálható a saját :math:`f(J)`
képére. A deriválhatóságból következő folytonosság és a
Bolzano–Darboux-tétel miatt :math:`f(J)` intervallum. Mivel
:math:`u` a :math:`J` belső pontja és :math:`f|_J` szigorúan
monoton, :math:`f(u)` az :math:`f(J)` belső pontja.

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
