/* eslint-disable @typescript-eslint/no-explicit-any */


import { Request, RequestHandler, Response } from 'express'

import { logError } from '@/log'
import { ControllerError } from '@/utils/ControllerError'

import { DEV } from '@/env.config'

export type Promisable<T> = T | Promise<T>

export type Dict = Record<string, string>

export type Empty = Record<string, never>

export type TypedHandler<
  RES = Empty,
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
> = (
  _req: Request<PATHPARAMS, RES, REQ, QUERY>,
  _res: Response<RES>,
) => Promisable<RES>

export type MiddlewareHandler<
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
> = (
  _req: Request<PATHPARAMS, any, REQ, QUERY>,
  _res: Response<any>,
) => Promisable<void>

export type RedirectHandler<
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
> = (_req: Request<PATHPARAMS, Empty, REQ, QUERY>) => Promisable<string>

export type RenderHandler<
  TEMPLATEPARAMS extends Dict = Empty,
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
> = (_req: Request<PATHPARAMS, Empty, REQ, QUERY>) => Promisable<[string, TEMPLATEPARAMS]>


const errorHandler = async(
  err: unknown,
  res: Response<string>,
) => {
  logError(err)
  try {
    const status = err instanceof ControllerError ? err.status : 500
    const htmlMsg = DEV
      ? err instanceof Error ? err.message : String(err)
      : err instanceof ControllerError ? err.message : 'unknown error'
    res.status(status).send(htmlMsg)
  } catch(err) {
    logError(err)
  }
}

export const controller = <
  RES = Empty,
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
>(
  handler: TypedHandler<RES, REQ, QUERY, PATHPARAMS>,
): RequestHandler<PATHPARAMS, RES | string, REQ, QUERY> => (
  async(req, res, _) => {
    try {
      const result = await handler(req, res)
      res.locals.body = result
      res.status(200).send(result)
      // next()
    } catch(err) {
      await errorHandler(err, res)
    }
  }
)

export const middleware = <
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
>(
  handler: MiddlewareHandler<REQ, QUERY, PATHPARAMS>,
): RequestHandler<PATHPARAMS, any | string, REQ, QUERY> => (
  async(req, res, next) => {
    try {
      await handler(req, res)
      await next()
    } catch(err) {
      await errorHandler(err, res)
    }
  }
)

export const redirect = <
  REQ = Empty,
  QUERY extends Dict = Empty,
  PATHPARAMS extends Dict = Empty,
>(
  handler: RedirectHandler<REQ, QUERY, PATHPARAMS>,
): RequestHandler<PATHPARAMS, any | string, REQ, QUERY> => (
  async(req, res) => {
    try {
      const url = await handler(req)
      res.redirect(url)
    } catch(err) {
      await errorHandler(err, res)
    }
  }
)
