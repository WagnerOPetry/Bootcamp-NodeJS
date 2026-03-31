import { Request, Response, NextFunction } from "express";
import { UserService } from "../../application/services/UserService";
 
export class UserController {
  constructor(private readonly userService: UserService) {}
 
  listar = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
 
	try{
	    const users = await this.userService.listar();
	    res.status(200).json(users.map((user) => ({
	      id: user.id,
	      nome: user.name,
	      email: user.email,
	      role: user.role,
	      active: user.active,
	      createdAt: user.createdAt,
	      updatedAt: user.updatedAt,
	    })));
    }catch(error){
		next(error);
	}
  };
 
  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  	try{
	    const user = await this.userService.buscarPorId(String(req.params.id));
	    res.status(200).json({
	      id: user.id,
	      nome: user.name,
	      email: user.email,
	      role: user.role,
	      active: user.active,
	      createdAt: user.createdAt,
	      updatedAt: user.updatedAt,
	    });
    }catch(error){
		next(error);
	}
  };
 
  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try{
	    const { nome, email, password, role, active } = req.body;
 
	    const user = await this.userService.criar({
	      nome,
	      email,
	      password,
	      role,
	      active,
	    });
 
	    res.status(201).json({
	      id: user.id,
	      nome: user.name,
	      email: user.email,
	      role: user.role,
	      active: user.active,
	      createdAt: user.createdAt,
	      updatedAt: user.updatedAt,
	    });
    }catch(error){
		  next(error);
	}
  };
 
  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  	try{
	    const { nome, email, role, active } = req.body;
	    const user = await this.userService.atualizar(String(req.params.id), {
	      nome,
	      email,
	      role,
	      active,
	    });
 
	    res.status(200).json({
	      id: user.id,
	      nome: user.name,
	      email: user.email,
	      role: user.role,
	      active: user.active,
	      createdAt: user.createdAt,
	      updatedAt: user.updatedAt,
	    });
    }catch(error){
		next(error);
	}
  };
 
  desativar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  	try{
	    const user = await this.userService.desativar(String(req.params.id));
 
	    res.status(200).json({
	      message: "Usuário desativado com sucesso",
	      user: {
	        id: user.id,
	        nome: user.name,
	        email: user.email,
	        role: user.role,
	        active: user.active,
	      },
	    });
    }catch(error){
		next(error);
	}
  };
}
