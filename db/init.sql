--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5 (Debian 17.5-1.pgdg110+1)
-- Dumped by pg_dump version 17.5 (Debian 17.5-1.pgdg110+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: points; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.points (
    id integer NOT NULL,
    name text,
    geom public.geometry(Point,4326),
    minzoomvisible integer,
    icone character varying,
    latitude double precision,
    longitude double precision,
    taille_objet double precision[],
    position_objet double precision[],
    depart boolean
);


--
-- Name: points_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.points_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: points_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.points_id_seq OWNED BY public.points.id;


--
-- Name: points id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.points ALTER COLUMN id SET DEFAULT nextval('public.points_id_seq'::regclass);


--
-- Data for Name: points; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.points VALUES (3, 'ChatNoir', '0101000020E6100000D2BEA87040B60240D47EEAF597714840', 15, 'assets/images/chat.png', 48.887449969768255, 2.338990097188664, '{60,100}', '{2.338990097188664,48.887449969768255}', false);
INSERT INTO public.points VALUES (1, 'BarChat', '0101000020E6100000F9F9550473F902403F25C28F8F6D4840', 15, 'assets/images/barchat.png', 48.85594365100632, 2.37180140864734, '{60,70}', '{2.37180140864734,48.85594365100632}', true);
INSERT INTO public.points VALUES (2, 'Laitiere', '0101000020E610000097120CCC768A1340DFF8714B272E4A40', 15, 'assets/images/laitiere.png', 52.36057417931601, 4.885218799816946, '{60,90}', '{4.885218799816946,52.36057417931601}', false);
INSERT INTO public.points VALUES (4, 'Pingouin', '0101000020E6100000F06745B2A885C3BF6D037A268BC44940', 15, 'assets/images/pingouin.png', 51.535496530129286, -0.15251644806522746, '{60,70}', '{-0.15251644806522746,51.535496530129286}', false);
INSERT INTO public.points VALUES (5, 'ChatAnglais', '0101000020E61000007AF100F2B02EF8BF2BC289F870514840', 15, 'assets/images/chatanglais.png', 48.636260096802594, -1.511399216963666, '{60,70}', '{-1.511399216963666,48.636260096802594}', false);


--
-- Name: points_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.points_id_seq', 15, true);


--
-- Name: points points_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.points
    ADD CONSTRAINT points_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

