import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma.module';
import { UsersModule } from './users/users.module';
import { MusicsModule } from './musics/musics.module';
import { PurchasesModule } from './purchases/purchases.module';
import { WithdrawalsModule } from './withdrawals/withdrawals.module';
import { StreamsModule } from './streams/streams.module';
import { LibraryModule } from './library/library.module';
import { ExploreModule } from './explore/explore.module';
import { StatsModule } from './stats/stats.module';
import { ArtistModule } from './artist/artist.module';
import { LicensesModule } from "./licenses/licenses.module";
import { BeatsModule } from "./beats/beats.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    MusicsModule,
    PurchasesModule,
    WithdrawalsModule,
    StreamsModule,
    LibraryModule,
    ExploreModule,
    StatsModule,
    ArtistModule,
    LicensesModule,
    BeatsModule,
],
})
export class AppModule {}
