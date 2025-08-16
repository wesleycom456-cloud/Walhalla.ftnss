import React from "react";
import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Brain, Shield, Star, Users, GraduationCap, Shirt, FlaskConical, MapPin, Mail, Phone, Instagram, Linkedin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Palette
// white #ffffff, gold #D4AF37, black #0B0B0B, gray #111315

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const k = {
  gold: "#D4AF37",
  black: "#0B0B0B",
  dark: "#111315"
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 }
};

export default function WalhallaSite() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-zinc-200">
        <Section className="flex items-center justify-between py-3">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-black grid place-items-center shadow-md">
              <Shield className="h-5 w-5" color={k.gold} />
            </div>
            <div className="leading-tight">
              <p className="text-lg font-extrabold tracking-widest" style={{letterSpacing:"0.2em"}}>WALHALLA</p>
              <p className="text-[11px] uppercase text-zinc-600 -mt-1">Corpo Forte, Espírito Elevado</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {[
              ["Sobre", "sobre"],
              ["Missão & Visão", "missao"],
              ["Parceria UNIASSELVI", "parceria"],
              ["Serviços", "servicos"],
              ["Produtos", "produtos"],
              ["Resultados", "resultados"],
              ["Futuro", "futuro"],
              ["Equipe", "equipe"],
              ["Contato", "contato"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`} className="hover:text-black text-zinc-700 transition-colors">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contato"><Button className="rounded-2xl px-5" style={{backgroundColor:k.black}}>
              Fale Conosco
            </Button></a>
          </div>
        </Section>
      </header>

      {/* HERO */}
      <div id="home" className="relative overflow-hidden border-b border-zinc-200">
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:"radial-gradient(circle at 20% 10%, #000 0, transparent 30%), radial-gradient(circle at 80% 70%, #000 0, transparent 30%)"}}/>
        <Section className="py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Uma academia que une <span style={{color:k.gold}}>força</span>, propósito e espiritualidade.
            </h1>
            <p className="mt-5 text-zinc-700 text-lg max-w-xl">
              Nascida dentro da <strong>UNIASSELVI</strong>, a Valhalla transforma o modo como o treinamento é vivenciado: corpo, mente e espírito evoluindo juntos.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="#servicos"><Button className="rounded-2xl px-6" style={{backgroundColor:k.black}}>Conhecer Serviços</Button></a>
              <a href="#produtos"><Button variant="outline" className="rounded-2xl px-6 border-black text-black">Linha Walhalla</Button></a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-zinc-600">
              <span className="inline-flex items-center gap-2"><Star className="h-4 w-4" color={k.gold}/> +2.500 alunos</span>
              <span className="inline-flex items-center gap-2"><Users className="h-4 w-4" color={k.gold}/> 60 estagiários</span>
              <span className="inline-flex items-center gap-2"><GraduationCap className="h-4 w-4" color={k.gold}/> Incubada na UNIASSELVI</span>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="relative">
            <div className="aspect-[4/3] rounded-3xl border border-zinc-200 shadow-sm overflow-hidden bg-gradient-to-br from-white to-zinc-50 grid place-items-center">
              <div className="text-center p-8">
                <Shield className="h-16 w-16 mx-auto" color={k.gold}/>
                <p className="mt-4 text-xl font-semibold tracking-wide">WALHALLA</p>
                <p className="text-sm text-zinc-600">Corpo Forte • Espírito Elevado</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rotate-[-6deg] rounded-2xl bg-black text-white px-4 py-2 text-sm shadow-lg">Estética clean • Detalhes dourados</div>
          </motion.div>
        </Section>
      </div>

      {/* SOBRE */}
      <Section id="sobre" className="py-16 lg:py-24">
        <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Quem somos</h2>
            <p className="mt-4 text-zinc-700">
              A Walhalla é uma empresa do ramo fitness criada por alunos da <strong>UNIASSELVI</strong> com o objetivo de
              transformar a forma como o treinamento físico é vivenciado. Somos mais que uma academia: somos uma experiência
              que une força, propósito e espiritualidade. Nosso símbolo é o anjo, representando a força que protege, guia e inspira.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[{t:"Força", i:Dumbbell},{t:"Equilíbrio", i:HeartPulse},{t:"Elevação", i:Brain}].map(({t,i:Icon},idx)=>(
              <Card key={idx} className="rounded-2xl border-zinc-200">
                <CardContent className="p-6 text-center">
                  <Icon className="h-8 w-8 mx-auto" color={k.gold}/>
                  <p className="mt-3 font-semibold">{t}</p>
                  <p className="text-xs text-zinc-600">Corpo, mente e espírito em evolução contínua.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* MISSAO & VISAO */}
      <div id="missao" className="bg-zinc-50 border-y border-zinc-200">
        <Section className="py-16 lg:py-24 grid md:grid-cols-2 gap-8">
          <Card className="rounded-3xl border-black/10">
            <CardHeader>
              <CardTitle className="text-2xl">Missão</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-700">
              Promover saúde física, equilíbrio emocional e desenvolvimento pessoal, integrando inovação, estética e espiritualidade dentro do universo fitness.
            </CardContent>
          </Card>
          <Card className="rounded-3xl border-black/10">
            <CardHeader>
              <CardTitle className="text-2xl">Visão</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-700">
              Ser referência nacional em fitness universitário, com atuação em academias, projetos sociais e expansão para todos os polos da UNIASSELVI, onde tudo começou.
            </CardContent>
          </Card>
        </Section>
      </div>

      {/* PARCERIA */}
      <Section id="parceria" className="py-16 lg:py-24">
        <motion.div {...fadeUp}>
          <h2 className="text-3xl md:text-4xl font-bold">Parceria com a UNIASSELVI</h2>
          <p className="mt-4 text-zinc-700 max-w-3xl">
            A Walhalla é uma empresa incubada dentro da UNIASSELVI, exemplo de como o empreendedorismo pode nascer na universidade e se tornar realidade.
            Contribuímos com estágios práticos, projetos de extensão, parcerias com eventos e reinvestimos parte do lucro em bolsas e melhorias no campus.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Estágios práticos", "Educação Física, Nutrição, Marketing e Gestão"],
              ["Projetos de extensão", "Atividades abertas à comunidade"],
              ["Eventos universitários", "Semanas acadêmicas e feiras de saúde"],
              ["Pesquisa & TCC", "Empreendedorismo fitness"],
            ].map(([t,d],i)=> (
              <Card key={i} className="rounded-2xl border-zinc-200">
                <CardContent className="p-6">
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-zinc-600">{d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* SERVIÇOS */}
      <div id="servicos" className="bg-white">
        <Section className="py-16 lg:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">O que oferecemos</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {icon:Dumbbell, title:"Treinos de Força & HIIT", desc:"Periodização inteligente, performance e segurança."},
              {icon:HeartPulse, title:"Personal Trainer", desc:"Acompanhamento individual com metas e métricas."},
              {icon:Brain, title:"Nutrição & Psicologia", desc:"Integração corpo-mente para resultados sustentáveis."},
            ].map((s,i)=> (
              <Card key={i} className="rounded-3xl border-zinc-200">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <s.icon className="h-6 w-6" color={k.gold}/>
                    <CardTitle className="text-lg">{s.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-zinc-700">{s.desc}</CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* PRODUTOS */}
      <div id="produtos" className="bg-zinc-50 border-y border-zinc-200">
        <Section className="py-16 lg:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">Linha Walhalla</h2>
          <p className="mt-3 text-zinc-700">Estética clean, identidade dourado-preto-branco e foco em desempenho.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[{icon:Shirt, t:"Valhalla Wear", d:"Roupas fitness premium com o símbolo do anjo."}, {icon:FlaskConical, t:"Suplementos", d:"Whey, pré-treino e barras com identidade clean."}, {icon:Shield, t:"Acessórios", d:"Garrafa, toalha, faixas e mochila."}].map((p,i)=> (
              <Card key={i} className="rounded-3xl border-zinc-200">
                <CardContent className="p-6">
                  <p className="flex items-center gap-3 font-semibold"><p className="rounded-full p-2 bg-black"><p className="sr-only">icon</p></p></p>
                  <div className="flex items-center gap-3"><p className="rounded-xl bg-black/90 p-2"><p className="sr-only">icon-bg</p></p><p className="font-semibold">{p.t}</p></div>
                  <p className="text-sm text-zinc-600 mt-2">{p.d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* RESULTADOS */}
      <Section id="resultados" className="py-16 lg:py-24">
        <h2 className="text-3xl md:text-4xl font-bold">Resultados (2025)</h2>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            ["Unidades Ativas", "3"],
            ["Alunos atendidos", "+2.500"],
            ["Estagiários", "60"],
            ["Produtos/mês", "+4.000"],
            ["Eventos/ano", "12"],
          ].map(([t,n],i)=> (
            <Card key={i} className="rounded-2xl border-zinc-200 text-center">
              <CardContent className="p-6">
                <p className="text-3xl font-extrabold" style={{color:k.black}}>{n}</p>
                <p className="text-xs text-zinc-600 mt-1">{t}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* FUTURO */}
      <div id="futuro" className="bg-white">
        <Section className="py-16 lg:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">Futuro da Walhalla</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              ["Expansão UNIASSELVI", "Unidades compactas em novos polos"],
              ["Franquia universitária", "Modelo escalável e sustentável"],
              ["Anjos do Movimento", "Treinos gratuitos em comunidades"],
            ].map(([t,d],i)=> (
              <Card key={i} className="rounded-3xl border-zinc-200">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{t}</CardTitle>
                </CardHeader>
                <CardContent className="text-zinc-700">{d}</CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* EQUIPE */}
      <div id="equipe" className="bg-zinc-50 border-y border-zinc-200">
        <Section className="py-16 lg:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">Equipe</h2>
          <p className="text-zinc-700 mt-2">Três mentes, um propósito.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              ["Wesley Lisboa Costa", "Diretor de Visão e Propósito"],
              ["Antônia Célia Oliveira Silva", "Diretora de Operações e Produto"],
              ["Thauan Matos Martins", "Diretor de Impacto e Futuro"],
            ].map(([n,c],i)=> (
              <Card key={i} className="rounded-3xl border-zinc-200">
                <CardContent className="p-6">
                  <div className="h-28 w-28 rounded-2xl bg-zinc-200 mx-auto" />
                  <p className="text-center mt-4 font-semibold">{n}</p>
                  <p className="text-center text-xs text-zinc-600">{c}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* CONTATO */}
      <Section id="contato" className="py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Fale com a Walhalla</h2>
            <p className="mt-3 text-zinc-700">Quer levar a Valhalla para o seu polo ou evento? Envie uma mensagem e retornamos em breve.</p>
            <div className="mt-6 space-y-2 text-sm text-zinc-700">
              <p className="inline-flex items-center gap-2"><MapPin className="h-4 w-4"/> Vitoria do Mearim, MA – Brasil</p>
              <p className="inline-flex items-center gap-2"><Mail className="h-4 w-4"/> @walhalla.ftnss</p>
              <p className="inline-flex items-center gap-2"><Phone className="h-4 w-4"/> (98) 9236-0695</p>
            </div>
            <div className="mt-4 flex gap-3">
              <Button variant="outline" className="rounded-2xl"><Instagram className="h-4 w-4 mr-2"/> Instagram</Button>
              <Button variant="outline" className="rounded-2xl"><Linkedin className="h-4 w-4 mr-2"/> LinkedIn</Button>
            </div>
          </div>
          <Card className="rounded-3xl border-zinc-200">
            <CardContent className="p-6">
              <form className="grid gap-4">
                <div>
                  <label className="text-sm">Nome</label>
                  <input className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-800" placeholder="Seu nome"/>
                </div>
                <div>
                  <label className="text-sm">E-mail</label>
                  <input type="email" className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-800" placeholder="voce@email.com"/>
                </div>
                <div>
                  <label className="text-sm">Mensagem</label>
                  <textarea rows={4} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-800" placeholder="Como podemos ajudar?"/>
                </div>
                <Button className="rounded-2xl" style={{backgroundColor:k.black}}>Enviar</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-black text-white">
        <Section className="py-10 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-white grid place-items-center"><Shield className="h-5 w-5" color={k.gold}/></div>
              <p className="font-extrabold tracking-widest">WALHALLA</p>
            </div>
            <p className="text-sm text-white/70 mt-3 max-w-sm">Treine com propósito. Viva com grandeza. Corpo Forte, Espírito Elevado.</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold mb-3">Mapa do Site</p>
            <div className="grid grid-cols-2 gap-2 text-white/80">
              {['Sobre','Missão & Visão','Parceria','Serviços','Produtos','Resultados','Futuro','Equipe','Contato'].map((l,i)=> (
                <a key={i} href={`#${l.toLowerCase().replace(/ & | /g,'').replace('ção','cao').replace('í','i')}`} className="hover:text-white">{l}</a>
              ))}
            </div>
          </div>
          <div className="text-sm">
            <p className="font-semibold mb-3">Cores da Marca</p>
            <div className="flex items-center gap-3">
              <span className="h-6 w-6 rounded-full border" style={{backgroundColor:'#ffffff'}}/>
              <span className="h-6 w-6 rounded-full border" style={{backgroundColor:k.gold}}/>
              <span className="h-6 w-6 rounded-full border" style={{backgroundColor:k.black}}/>
            </div>
            <p className="text-xs text-white/60 mt-3">© {new Date().getFullYear()} Walhalla. Todos os direitos reservados.</p>
          </div>
        </Section>
      </footer>
    </div>
  );
}
