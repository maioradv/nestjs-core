import { ExecutionContext, Injectable } from "@nestjs/common";
import { GqlContextType, GqlExecutionContext } from "@nestjs/graphql";
import { McpContextType } from '@nestjs/mcp';
import { ThrottlerGuard } from "@nestjs/throttler";

@Injectable()
export class AppThrottlerGuard extends ThrottlerGuard {
  protected async shouldSkip(context: ExecutionContext) {
    if (context.getType<McpContextType>() === 'mcp') return true;
    return super.shouldSkip(context);
  }

  getRequestResponse(context: ExecutionContext) {
    if(context.getType<GqlContextType>() === 'graphql'){
      const gqlCtx = GqlExecutionContext.create(context);
      const ctx = gqlCtx.getContext();
      return { req: ctx.req, res: ctx.res };
    }
    return {
      req: context.switchToHttp().getRequest(),
      res: context.switchToHttp().getResponse()
    }
  }
}