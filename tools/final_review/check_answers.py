"""Re-check every review answer with sympy / mpmath. Usage: python check_answers.py"""
from sympy import *
import mpmath as mp
x,t,th,n=symbols('x t theta n',positive=True)
def ind(F,f,pts=(0.7,1.3,2.1)):
  return all(abs(N((diff(F,x)-f).subs(x,z)))<1e-9 for z in pts)
R=[]
R+=[('1',ind(x/3*exp(3*x)-exp(3*x)/9,x*exp(3*x))),('2',ind(x*sin(x)+cos(x),x*cos(x))),('3',ind(x**2/2*log(x)-x**2/4,x*log(x)))]
R+=[('4',integrate((x+2)**-2,(x,1,oo))),('5',integrate(exp(-2*x),(x,0,oo))),('6',integrate(1/sqrt(x),(x,1,oo)))]
R+=[('7',integrate(2*pi*(x+1)*x,(x,0,2)), integrate(pi*(9-(x+1)**2),(x,0,2)))]
R+=[('8',integrate(2*pi*(5-x)*sqrt(x),(x,0,4)), integrate(pi*((5-x**2)**2-1),(x,0,2)))]
R+=[('9',integrate(2*pi*(x+2)*(x-x**2),(x,0,1)), integrate(pi*((sqrt(x)+2)**2-(x+2)**2),(x,0,1)))]
R+=[('10',mp.quad(lambda u:mp.sqrt(1+mp.cos(u)**2),[0,mp.pi])),('11',mp.quad(lambda u:mp.sqrt(1+4*u*u),[0,1]), (2*sqrt(5)+asinh(2))/4, N((2*sqrt(5)+asinh(2))/4)),('12',integrate(sqrt(1+x),(x,0,3)))]
R+=[('14 lim',limit(((2*n+1)/(n**2+5))/(1/n),n,oo)),('16',limit(2**(n+1)/(n+1)**2*n**2/2**n,n,oo)),('17',limit((n+1)**2/3**(n+1)*3**n/n**2,n,oo)),('18',limit(5/(n+1),n,oo))]
R+=[('19',ind(2*log(x+3)-log(x+5),0) if False else simplify(apart((x+7)/(x**2-x-6),x))),('20',apart((5*x-1)/(x**2-1),x))]
R+=[('21',ind(-cos(x)**3/3+cos(x)**5/5,sin(x)**3*cos(x)**2)),('22',ind(sin(x)**3/3-2*sin(x)**5/5+sin(x)**7/7,cos(x)**5*sin(x)**2)),('23',ind(x/2-sin(2*x)/4,sin(x)**2))]
R+=[('24',series(x**2*sin(3*x),x,0,12)),('25',series(x*sin(x**2),x,0,17)),('26',series(1/(1+x**2),x,0,8))]
R+=[('27',(diff(t**3-2*t,t)/diff(t**2+1,t)).subs(t,2)),('28',(diff(t**2-4*t,t)/diff(2*t-1,t)).subs(t,3)),('29',(diff(sin(t),t)/diff(cos(t),t)).subs(t,pi/4))]
R+=[('30',simplify(integrate((3+3*cos(th))**2/2,(th,0,pi/2)))),('31',integrate(cos(2*th)**2/2,(th,-pi/4,pi/4))),('32',integrate(16*sin(th)**2/2,(th,0,pi)))]
for r in R: print(r)
