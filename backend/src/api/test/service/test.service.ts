import { Inject, Injectable } from "@nestjs/common";
import { TestRepository } from "../repository/test.repository";
import { TestDto } from "../dto/test.dto";
import { PruebaIng } from "../entity/test.entity";


@Injectable()
export class TestService {
  @Inject(TestRepository)
  private testRepository: TestRepository;

  async createTest(body: TestDto): Promise<Boolean>{
    const Test : PruebaIng = new PruebaIng();
    Test.name = body.name;
    try {
      await this.testRepository.create(Test);
      return true;
    } catch (error) {
      return false
    }
  }

  async findTests(_name: string): Promise<PruebaIng[]>{
    return await this.testRepository.find(_name);
  }

}