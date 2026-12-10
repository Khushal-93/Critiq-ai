import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let controller: AppController;
  let appService: { getHealth: jest.Mock };

  beforeEach(async () => {
    appService = {
      getHealth: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: AppService, useValue: appService }],
    }).compile();

    controller = module.get<AppController>(AppController);
  });

  describe('getHealth', () => {
    it('returns the health payload provided by AppService', () => {
      const health = {
        name: 'Critiq API',
        status: 'healthy',
        version: '0.0.1',
        message: 'Welcome to Critiq 🚀',
      };
      appService.getHealth.mockReturnValue(health);

      expect(controller.getHealth()).toEqual(health);
      expect(appService.getHealth).toHaveBeenCalledTimes(1);
    });
  });
});
