import { Request, Response } from 'express';

export class ProductController {
    public async getProducts(req: Request, res: Response): Promise<void> {
        // Lógica para obter produtos
        res.send('Lista de produtos');
    }

    public async createProduct(req: Request, res: Response): Promise<void> {
        // Lógica para criar um novo produto
        res.send('Produto criado');
    }
}

export class UserController {
    public async getUsers(req: Request, res: Response): Promise<void> {
        // Lógica para obter usuários
        res.send('Lista de usuários');
    }

    public async createUser(req: Request, res: Response): Promise<void> {
        // Lógica para criar um novo usuário
        res.send('Usuário criado');
    }
}