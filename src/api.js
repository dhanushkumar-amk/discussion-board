import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/questions';

export const getQuestions    = ()             => axios.get(BASE_URL);
export const postQuestion    = (title)        => axios.post(BASE_URL, { title });
export const postComment     = (id, text)     => axios.post(`${BASE_URL}/${id}/comment`, { text });
export const deleteQuestion  = (id)           => axios.delete(`${BASE_URL}/${id}`);
export const deleteComment   = (id, commentId) => axios.delete(`${BASE_URL}/${id}/comment/${commentId}`);

