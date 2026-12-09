-- Ria / MoneyGram payment for customers outside Serbia.
alter table orders drop constraint if exists orders_payment_check;
alter table orders add constraint orders_payment_check check (payment in ('cod', 'bank', 'ria'));
