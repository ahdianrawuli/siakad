import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_USERS_SERVICE_HOST || 'http://localhost:4000';

const lists = () =>
    request(url_host, '/user', { method: 'GET' })


const QuestionBank = {
    lists,
}

export default QuestionBank;
