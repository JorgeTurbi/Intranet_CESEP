import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUserRegister } from '../Componentes/Interface/IUserRegister';
import { environment } from '../Enviroments/Enviroment.prod';
import { Observable } from 'rxjs';
import { IDepartamento } from '../Componentes/Interface/IDepartamento';
import { DataResponse } from '../Componentes/Interface/DataResponse';
import { ConsultaJceResponse } from '../Componentes/Interface/ConsultaJceResponse';
import { IResponseTokenDataService } from '../Componentes/Interface/IResponseTokenDataService';
import { IUserDataService } from '../Componentes/Interface/IUserDataService';
import { ILogin } from '../Componentes/Interface/ILogin';
import { IResponseLogin } from '../Componentes/Interface/IResponseLogin';
import { ICategoria } from '../Componentes/Interface/ICategoria';
import { IDocumentoDto } from '../Componentes/Interface/IDocumentoDto';
import { IDocumentos } from '../Componentes/Interface/Document';
import { NewsItem } from '../Componentes/Interface/NewsItem';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  http: HttpClient = inject(HttpClient);

  registerUser(user: IUserRegister): Observable<DataResponse<boolean>> {
    return this.http.post<DataResponse<boolean>>(`${environment.apiUrl}/Auth/Register`, user);
  }

  GetDepartamentos(): Observable<DataResponse<IDepartamento[]>> {
    return this.http.get<DataResponse<IDepartamento[]>>(`${environment.apiUrl}/Departamento/GetAll`);
  }

  getUserData(cedula: string): Observable<ConsultaJceResponse> {

    return this.http.get<ConsultaJceResponse>(`${environment.dataUrl}/ConsultaJCE?Cedula=${cedula}`);
  }
  getTokendATA(login: IUserDataService): Observable<IResponseTokenDataService> {

    return this.http.post<IResponseTokenDataService>(`${environment.dataUrl}/Account`, login);
  }
  login(login: ILogin): Observable<DataResponse<IResponseLogin>> {

    return this.http.post<DataResponse<IResponseLogin>>(`${environment.apiUrl}/Auth/Login`, login);
  }

  guardarClave(key: string, value: string) {
    localStorage.setItem(`${key}`, value);
  }
  getClave(key: string): string | null {
    return localStorage.getItem(key);
  }

  isLogin():boolean
  {
  return localStorage.getItem('token')!=null? true:false;
  }
  limpiar()
  {
    localStorage.clear;
    localStorage.removeItem("token");
    localStorage.removeItem("perfil");
  }

  guardarCategoriaComunicacion(comunicacion:ICategoria):Observable<DataResponse<boolean>>
  {
    return this.http.post<DataResponse<boolean>>(`${environment.apiUrl}/Categoria/crear-comunicacion`,comunicacion)
  }
    guardarCategoriaDocumento(documento:ICategoria):Observable<DataResponse<boolean>>
  {
    return this.http.post<DataResponse<boolean>>(`${environment.apiUrl}/Categoria/crear-documentacion`,documento)
  }
      getListCategoria():Observable<DataResponse<ICategoria[]>>
  {
    return this.http.get<DataResponse<ICategoria[]>>(`${environment.apiUrl}/Categoria/Listar`,)
  }

    deleteCategoria(id:number):Observable<DataResponse<boolean>>
    {
      return this.http.delete<DataResponse<boolean>>(`${environment.apiUrl}/Categoria/DeleteCategoria?id=${id}`)
    }

    uploadDocumento(formData: FormData):Observable<DataResponse<boolean>> {
  return this.http.post<DataResponse<boolean>>(`${environment.apiUrl}/Documento/upload`,formData);
}
getAlldocuments():Observable<DataResponse<IDocumentos[]>>
{
    return this.http.get<DataResponse<IDocumentos[]>>(`${environment.apiUrl}/Documento/GetAllDocuments`);
}

getListComunicaciones():Observable<DataResponse<NewsItem[]>>
{
  return this.http.get<DataResponse<NewsItem[]>>(`${environment.apiUrl}/Documento/ListarComunicaciones`);
}
  addComunicacion(data:NewsItem):Observable<DataResponse<boolean>>
  {
    return this.http.post<DataResponse<boolean>>(`${environment.apiUrl}/Documento/CrearComunicacion`,data);
  }

}
