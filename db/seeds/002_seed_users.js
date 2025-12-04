import bcrypt from  'bcryptjs';
const user = [
    {
        username: 'un01',
        name: 'Nguyen Van A',
        email: 'nguyenvana@example.com',
        password: bcrypt.hashSync('123', 10)
    },
    {
        username: 'un02',
        name: 'Tran Thi B',
        email: 'tranthib@example.com',
        password: bcrypt.hashSync('123', 10)
    }
];

export async function seed (knex) {
    await knex.transaction(async (trx) => {
        await   trx('users').del();
        await trx('users').insert(user);
    });
}