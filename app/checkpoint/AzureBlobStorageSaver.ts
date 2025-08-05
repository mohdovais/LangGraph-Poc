import type { RunnableConfig } from "@langchain/core/runnables";
import {
    BaseCheckpointSaver,
    type Checkpoint,
    type CheckpointMetadata,
    type CheckpointTuple,
} from "@langchain/langgraph";
import type {
    ChannelVersions,
    CheckpointListOptions,
    PendingWrite,
} from "@langchain/langgraph-checkpoint";

class AzureBlobStorageSaver extends BaseCheckpointSaver {
    getTuple(config: RunnableConfig): Promise<CheckpointTuple | undefined> {
        throw new Error("Method `getTuple` not implemented.");
    }

    list(
        config: RunnableConfig,
        options?: CheckpointListOptions,
    ): AsyncGenerator<CheckpointTuple> {
        throw new Error("Method `list` not implemented.");
    }

    put(
        config: RunnableConfig,
        checkpoint: Checkpoint,
        metadata: CheckpointMetadata,
        newVersions: ChannelVersions,
    ): Promise<RunnableConfig> {
        throw new Error("Method `put` not implemented.");
    }

    putWrites(
        config: RunnableConfig,
        writes: PendingWrite[],
        taskId: string,
    ): Promise<void> {
        throw new Error("Method `putWrites` not implemented.");
    }

    deleteThread(threadId: string): Promise<void> {
        throw new Error("Method `deleteThread` not implemented.");
    }
}

export { AzureBlobStorageSaver };
