# Plantilla de Excel gratis: python3 scripts/plantilla-excel.py public/plantillas/control-de-prestamos.xlsx (pide openpyxl).
import sys, datetime as dt, re, zipfile, io
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side,NamedStyle
from openpyxl.formatting.rule import CellIsRule
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter as CL
out=sys.argv[1]; today=dt.date.today(); wb=Workbook(); cache={}
G='0C3A2B'; s=Side(style='thin',color='DFE5DE'); box=Border(s,s,s,s); mid=Alignment(vertical='center'); fill=lambda c:PatternFill('solid',fgColor=c)
def style(name,font={},bg=None,nf='General',al=mid,b=box):
    n=NamedStyle(name=name,font=Font(name='Arial',size=font.pop('size',11),**font),alignment=al,number_format=nf)
    if bg:n.fill=fill(bg)
    if b:n.border=b
    wb.add_named_style(n); return name
cen=Alignment(horizontal='center',vertical='center',wrap_text=True); wr=Alignment(vertical='center',wrap_text=True)
style('tit',dict(bold=True,size=18,color=G),b=None); style('nota',dict(color='5B6A62'),b=None); style('txt',al=wr,b=None); style('lnk',dict(bold=True,underline='single',color='0B6E4F'),b=None)
style('hin',dict(bold=True,color='FFFFFF'),G,al=cen); style('hcal',dict(bold=True,color='FFFFFF'),'5B6A62',al=cen)
inp={k:style('in_'+k,bg='FFF7DC',nf=f) for k,f in dict(t='General',n='#,##0',p='0%',d='dd/mm/yyyy').items()}
style('cal',nf='#,##0'); style('cen',al=cen); style('big',dict(bold=True,size=13),nf='#,##0')
def put(w,ref,v,st,val=None):
    c=w[ref]; c.style=st
    if v is not None: c.value=v
    if val is not None: cache[(w.title,ref)]=val
N,P,r0=300,3000,5; last=r0+N-1; pl=P+4
pre=[1,'Ana Pérez (ejemplo)','300 000 0000',today-dt.timedelta(8),500000,.10,24,1]; pag=[(today-dt.timedelta(7-i),1,23000,'Efectivo','Carlos') for i in range(7)]
h=wb.active; h.title='Cómo usar'; L=wb.create_sheet('Préstamos'); K=wb.create_sheet('Pagos'); R=wb.create_sheet('Resumen')
for w in wb: w.sheet_view.showGridLines=False
h.column_dimensions['A'].width=96; put(h,'A1','Control de préstamos','tit'); h.row_dimensions[1].height=28
for i,t in enumerate(['1. Escribe solo en las celdas amarillas. Lo demás se calcula solo.','2. En "Préstamos" anota cada crédito en una fila: cliente, fecha, monto, interés, cuotas y cada cuántos días paga (1 diario, 7 semanal, 15 quincenal, 30 mensual).','3. En "Pagos" anota cada pago con el número del préstamo. El saldo y el atraso cambian al instante.','4. En "Resumen" ves cuánto te deben, cuánto está atrasado y cuánto entró hoy.','5. La primera fila y sus pagos son un ejemplo. Bórralos cuando empieces.','El interés es un porcentaje fijo que se suma una sola vez al monto. El atraso cuenta días corridos: no descuenta domingos ni festivos.'],3): put(h,f'A{i}',t,'txt'); h.row_dimensions[i].height=34
put(h,'A10','¿Cobran varias personas o necesitas la ruta en el celular? Conoce Cobro Fácil: cobrofacil.co','lnk'); h['A10'].hyperlink='https://cobrofacil.co/'; h['A10'].style='lnk'
put(L,'A1','Préstamos','tit'); put(L,'A2','Escribe en las columnas amarillas (B a H).','nota')
for c,(t,wd) in enumerate(zip(['N.º','Cliente','Celular','Fecha','Monto','Interés','Cuotas','Cada cuántos días','Total a pagar','Valor cuota','Pagado','Saldo','Atrasado','Estado'],[6,28,16,13,14,10,9,12,15,13,14,14,14,12]),1): put(L,f'{CL(c)}4',t,'hin' if 2<=c<=8 else 'hcal'); L.column_dimensions[CL(c)].width=wd
L.row_dimensions[4].height=34; L.freeze_panes='C5'
T=550000; pd=161000; due=round(T/24*8); atr=due-pd; res=[T,round(T/24),pd,T-pd,atr,'Atrasado' if atr>0 else 'Al día']
for i in range(N):
    r=r0+i; put(L,f'A{r}',i+1,'cen')
    for c,k in enumerate('ttdnpnn',2): put(L,f'{CL(c)}{r}',pre[c-1] if i==0 else None,inp[k])
    ok=f'=IF(OR(E{r}="",G{r}="",D{r}=""),"",'
    for c,f,v in zip('IJKLMN',[f'ROUND(E{r}*(1+F{r}),0))',f'ROUND(I{r}/G{r},0))',f'SUMIFS(Pagos!$C$5:$C${pl},Pagos!$B$5:$B${pl},A{r}))',f'I{r}-K{r})',f'MAX(0,ROUND(MIN(I{r},I{r}/G{r}*MIN(G{r},INT((TODAY()-D{r})/MAX(1,H{r}))))-K{r},0)))',f'IF(L{r}<=0,"Pagado",IF(M{r}>0,"Atrasado","Al día")))'],res): put(L,f'{c}{r}',ok+f,'cen' if c=='N' else 'cal',v if i==0 else '')
for t,bg,fc in(('Atrasado','FBE5E3','C22F2B'),('Al día','E0F2E3','1D7A3A'),('Pagado','E8ECE7','5B6A62')): L.conditional_formatting.add(f'N{r0}:N{last}',CellIsRule(operator='equal',formula=[f'"{t}"'],fill=PatternFill(bgColor=bg),font=Font(color=fc,bold=True)))
v=DataValidation(type='decimal',operator='between',formula1='0',formula2='10',allow_blank=True,showErrorMessage=True,errorTitle='Interés',error='Escribe el interés en porcentaje, por ejemplo 10%.'); L.add_data_validation(v); v.add(f'F{r0}:F{last}')
put(K,'A1','Pagos','tit'); put(K,'A2','Una fila por pago. El número es el de la primera columna de "Préstamos".','nota')
for c,(t,wd) in enumerate(zip(['Fecha','N.º de préstamo','Valor','Medio','Recibió','Cliente'],[13,13,14,16,20,30]),1): put(K,f'{CL(c)}4',t,'hin' if c<6 else 'hcal'); K.column_dimensions[CL(c)].width=wd
K.row_dimensions[4].height=34; K.freeze_panes='A5'
for i in range(P):
    r=5+i
    for c,k in enumerate('dnntt',1): put(K,f'{CL(c)}{r}',pag[i][c-1] if i<len(pag) else None,inp[k])
    put(K,f'F{r}',f'=IF(B{r}="","",IFERROR(INDEX(\'Préstamos\'!$B${r0}:$B${last},MATCH(B{r},\'Préstamos\'!$A${r0}:$A${last},0))&"","No existe ese número"))','cal',pre[1] if i<len(pag) else '')
v=DataValidation(type='list',formula1='"Efectivo,Transferencia,Otro"',allow_blank=True); K.add_data_validation(v); v.add(f'D5:D{pl}')
put(R,'A1','Resumen','tit'); put(R,'A2','Se calcula solo. No escribas aquí.','nota'); R.column_dimensions['A'].width=38; R.column_dimensions['B'].width=20
a=lambda c:f"'Préstamos'!${c}${r0}:${c}${last}"; pf=f'Pagos!$A$5:$A${pl}'; pv=f'Pagos!$C$5:$C${pl}'
mes=sum(p[2] for p in pag if (p[0].year,p[0].month)==(today.year,today.month))
for i,(t,f,val) in enumerate([('Te deben en total',f'=SUM({a("L")})',T-pd),('Atrasado',f'=SUM({a("M")})',atr),('Prestado (todos los créditos)',f'=SUM({a("E")})',500000),('Cobrado hoy',f'=SUMIFS({pv},{pf},TODAY())',0),('Cobrado este mes',f'=SUMIFS({pv},{pf},">="&DATE(YEAR(TODAY()),MONTH(TODAY()),1),{pf},"<="&TODAY())',mes),('Créditos activos',f'=COUNTIF({a("N")},"Al día")+COUNTIF({a("N")},"Atrasado")',1),('Créditos atrasados',f'=COUNTIF({a("N")},"Atrasado")',int(atr>0))],4): put(R,f'A{i}',t,'txt'); put(R,f'B{i}',f,'big',val); R.row_dimensions[i].height=26
for w,rows in((L,'4:4'),(K,'4:4'),(R,None)):
    w.page_setup.orientation='landscape'; w.page_setup.fitToWidth=1; w.page_setup.fitToHeight=0; w.sheet_properties.pageSetUpPr.fitToPage=True
    if rows: w.print_title_rows=rows
wb.calculation.fullCalcOnLoad=True; wb.properties.creator='Cobro Fácil'; wb.properties.title='Control de préstamos'
buf=io.BytesIO(); wb.save(buf)
# valores guardados junto a cada fórmula, para que se vean también en la vista previa del celular
names={f'xl/worksheets/sheet{i}.xml':w.title for i,w in enumerate(wb,1)}
zi=zipfile.ZipFile(buf); zo=zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED)
for n in zi.namelist():
    d=zi.read(n)
    if n in names:
        def rep(m):
            v=cache[(names[n],m[1])]; t=' t="str"' if isinstance(v,str) else ''
            return f'<c r="{m[1]}"{re.sub(chr(32)+"t=.[a-z]*.","",m[2])}{t}><f>{m[3]}</f><v>{v}</v></c>'
        d=re.sub(r'<c r="([A-Z]+\d+)"([^>]*)><f>(.*?)</f><v ?/?>(?:</v>)?</c>',rep,d.decode()).encode()
    zo.writestr(n,d)
zo.close(); print(res,mes,len(cache))
