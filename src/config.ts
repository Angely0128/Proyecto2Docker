import { registerAs } from '@nestjs/config';

export default registerAs('config', () => ({
database:{
  type: 'mysql',
  host: process.env.MYSQL_HOST,
  port: parseInt(process.env.MYSQL_PORT || '3306' , 10),
  username: process.env.MYSQL_USERNAME,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_NAME,
  autoLoadEntities: true,
  synchronize: true,
}
}));
