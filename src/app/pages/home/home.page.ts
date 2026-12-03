import { Component } from '@angular/core';
import { LivrosService } from '../../services/livros.service';
import { Livro, LivroExibicao } from '../../models/livro';
@Component({selector:'app-home',standalone:false,templateUrl:'./home.page.html',styleUrls:['./home.page.scss']})
export class HomePage {livros:LivroExibicao[]=[];livroSelecionado:LivroExibicao|null=null;carregando=false;buscou=false;mensagemErro='';constructor(private livrosService:LivrosService){}
buscarLivros():void{this.carregando=true;this.buscou=true;this.mensagemErro='';this.livroSelecionado=null;this.livrosService.buscarLivros().subscribe({next:(dados:Livro[])=>{this.livros=dados.map(livro=>({...livro,anoPublicacao:this.extrairAno(livro.releaseDate)}));this.carregando=false;if(this.livros.length===0)this.mensagemErro='A API não retornou livros no momento. Tente novamente.'},error:(erro:unknown)=>{console.error('Erro ao consultar a PotterAPI:',erro);this.livros=[];this.carregando=false;this.mensagemErro='Não foi possível carregar os livros. Verifique sua conexão e tente novamente.'}})}
selecionarLivro(livro:LivroExibicao):void{this.livroSelecionado=livro}
private extrairAno(data:string):string{const resultado=data?.match(/\b(?:19|20)\d{2}\b/);return resultado?resultado[0]:'Ano não informado'}}