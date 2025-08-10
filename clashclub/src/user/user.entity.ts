// // user.entity.ts
// import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

// @Entity('users')
// export class User {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column({ unique: true })
//   username: string;

//   @Column({ unique: true })
//   email: string;

//   @Column({ unique: true })
//   phone: string;

//   @Column()
//   password: string;

//   @Column()
//   role: 'admin' | 'client';
// }


// user.entity.ts
// import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

// @Entity('users')
// export class User {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column()
//   username: string;

//   @Column()
//   email: string;

//   @Column()
//   phone: string;

//   @Column()
//   password: string;

//   @Column()
//   role: 'admin' | 'user';
// }

import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 50, name: 'id_user', default: '0' })
  idUser: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  username: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ type: 'varchar', length: 20, name: 'dial_code', default: '+91' })
  dialCode: string;

  @Column({ type: 'varchar', length: 20, default: '0' })
  phone: string;

  @Column({ type: 'varchar', length: 100, default: '0' })
  token: string;

  @Column({ type: 'varchar', length: 50, name: 'name_user', default: '0' })
  nameUser: string;

  @Column({ type: 'varchar', length: 300, default: '0' })
  password: string;

  @Column({
    type: 'varchar',
    length: 250,
    name: 'plain_password',
    nullable: true,
  })
  plainPassword: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  money: string;

  @Column({ type: 'float', name: 'total_money', default: 0 })
  totalMoney: number;

  @Column({ type: 'float', name: 'bonus_money', default: 0 })
  bonusMoney: number;

  @Column({ type: 'varchar', length: 255, default: '0' })
  commission: string;

  @Column({ type: 'int', name: 'givecommission', default: 100 })
  giveCommission: number;

  @Column({ type: 'int', default: 0 })
  level: number;

  @Column({ type: 'int', default: 0 })
  rank: number;

  @Column({ type: 'varchar', length: 30, default: '0' })
  code: string;

  @Column({ type: 'varchar', length: 30, default: '0' })
  invite: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  promocode: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  ctv: string | null;

  @Column({ type: 'int', default: 0 })
  veri: number;

  @Column({ type: 'varchar', length: 50 })
  role: string;

  @Column({ type: 'varchar', length: 10, default: '0' })
  otp: string;

  @Column({ type: 'varchar', length: 50, name: 'ip_address', default: '0' })
  ipAddress: string;

  @Column({ type: 'int', default: 0 })
  status: number;

  @Column({ type: 'int', name: 'cricketStatus', default: 1 })
  cricketStatus: number;

  @Column({ type: 'int', name: 'tennisStatus', default: 1 })
  tennisStatus: number;

  @Column({ type: 'int', name: 'footballStatus', default: 1 })
  footballStatus: number;

  @Column({ type: 'int', name: 'casinoStatus', default: 1 })
  casinoStatus: number;

  @Column({ type: 'int', name: 'icasinoStatus', default: 1 })
  icasinoStatus: number;

  @Column({ type: 'int', name: 'greyhoundStatus', default: 1 })
  greyhoundStatus: number;

  @Column({ type: 'int', name: 'horseStatus', default: 1 })
  horseStatus: number;

  @Column({ type: 'int', default: 0 })
  betlock: number;

  @Column({ type: 'int', default: 0 })
  fancylocked: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  city: string | null;

  @Column({ type: 'varchar', length: 255, default: () => 'CURRENT_TIMESTAMP' })
  today: string;

  @Column({ type: 'varchar', length: 50, default: '0' })
  time: string;

  @Column({ type: 'varchar', length: 50, name: 'time_otp', default: '0' })
  timeOtp: string;

  @Column({ type: 'int', name: 'user_level', default: 0 })
  userLevel: number;

  @Column({ type: 'varchar', length: 50, default: '1-a6662edb.png' })
  avatar: string;

  @Column({ type: 'int', name: 'vip_level', default: 0 })
  vipLevel: number;

  @CreateDateColumn({
    type: 'datetime',
    name: 'login_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  loginAt: Date;

  @Column({ type: 'int', name: 'create_status', default: 0 })
  createStatus: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  createdBy: string | null;

  @Column({ type: 'int', default: 0 })
  partnership: number;

  @Column({ type: 'int', name: 'transactionpass', default: 0 })
  transactionPass: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  remark: string | null;

  @Column({ type: 'int', name: 'addnumberofuser', nullable: true })
  addNumberOfUser: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  expiredtoken: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  blockedsession: string | null;

  @Column({ type: 'int', name: 'loginLimit', default: 1 })
  loginLimit: number;

  @Column({ type: 'int', name: 'remaining_bet', default: 0 })
  remainingBet: number;
}
