import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { InMemoryDatabaseService } from './inmemory-database.service';

@Global()
@Module({
  providers: [
    {
      provide: DatabaseService,
      useClass: InMemoryDatabaseService, // Используем in-memory версию как основную
    },
    InMemoryDatabaseService,
  ],
  exports: [DatabaseService],
})
export class DatabaseModule {}
