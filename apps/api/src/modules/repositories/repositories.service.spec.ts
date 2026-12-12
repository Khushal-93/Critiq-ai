import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { GitService } from '../git/git.service';
import { RepositoriesService } from './repositories.service';

describe('RepositoriesService', () => {
  let service: RepositoriesService;
  let prisma: {
    repository: {
      findMany: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      repository: {
        findMany: jest.fn(),
      },
    };

    const gitService = {
      cloneRepository: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RepositoriesService,
        { provide: PrismaService, useValue: prisma },
        { provide: GitService, useValue: gitService },
      ],
    }).compile();

    service = module.get<RepositoriesService>(RepositoriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns only repositories owned by the requested user, newest first', async () => {
    const repositories = [
      { id: 'repo-2', ownerId: 'user-1' },
      { id: 'repo-1', ownerId: 'user-1' },
    ];
    prisma.repository.findMany.mockResolvedValue(repositories);

    await expect(service.getImportedRepositories('user-1')).resolves.toEqual(
      repositories,
    );

    expect(prisma.repository.findMany).toHaveBeenCalledWith({
      where: { ownerId: 'user-1' },
      orderBy: { createdAt: 'desc' },
    });
  });
});
