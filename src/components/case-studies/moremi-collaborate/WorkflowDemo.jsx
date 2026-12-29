"use client";
import React, { useState } from 'react';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';

function DraggableCard({ id }) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: id,
    });
    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 999
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={`bg-card p-3 rounded-lg shadow-sm border border-border cursor-grab active:cursor-grabbing group touch-none ${isDragging ? 'shadow-2xl ring-2 ring-primary rotate-2 scale-105' : 'hover:border-primary/50'}`}
        >
            <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-1.5 py-0.5 rounded">Urgent</span>
                <div className="flex -space-x-1">
                    <div className="w-4 h-4 rounded-full bg-gray-300 border border-white"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-white"></div>
                </div>
            </div>
            <p className="text-sm font-semibold text-foreground">Example case</p>
            <p className="text-xs text-foreground/70 mt-1">Waiting for review</p>
        </div>
    );
}

function DroppableColumn({ id, children, title }) {
    const { isOver, setNodeRef } = useDroppable({
        id: id,
    });

    return (
        <div ref={setNodeRef} className={`flex-1 rounded-xl p-3 transition-colors duration-200 ${isOver ? 'bg-primary/10 ring-2 ring-primary/20' : 'bg-secondary/40'}`}>
            <div className="flex justify-between items-center mb-4 px-1">
                <p className="text-sm font-semibold text-foreground">{title}</p>
                <span className="text-[10px] font-mono text-muted-foreground bg-background/50 px-1.5 rounded">{children ? 1 : 0}</span>
            </div>
            <div className="min-h-[120px] space-y-2">
                {children}
                {!children && <div className="h-full border-2 border-dashed border-border/50 rounded-lg opacity-50"></div>}
            </div>
        </div>
    );
}

export default function WorkflowDemo() {
    const [parent, setParent] = useState('Inbox');
    const draggableMarkup = <DraggableCard id="draggable" />;

    function handleDragEnd(event) {
        const { over } = event;
        if (over) {
            setParent(over.id);
        }
    }

    return (
        <div className="w-full max-w-3xl mx-auto my-12 pt-8 pb-4 px-4 bg-muted/10 border border-border/50 rounded-2xl select-none">
            <div className="text-center mb-8">
                <h3 className="font-semibold text-lg text-foreground">Move a case between stages</h3>
                <p className="text-sm text-foreground/80">Drag the example case, or use the buttons. This is a walkthrough of the review board, not live patient data.</p>
            </div>

            <DndContext onDragEnd={handleDragEnd}>
                <div className="flex gap-3 md:gap-6 overflow-x-auto pb-4">
                    {['Inbox', 'Analysis', 'Review'].map((id) => (
                        <DroppableColumn key={id} id={id} title={id}>
                            {parent === id ? draggableMarkup : null}
                        </DroppableColumn>
                    ))}
                </div>
            </DndContext>
            <div className="mt-3 flex flex-wrap gap-2">
                {['Inbox', 'Analysis', 'Review'].map((id) => (
                    <button
                        key={id}
                        type="button"
                        className="min-h-[44px] rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
                        aria-pressed={parent === id}
                        onClick={() => setParent(id)}
                    >
                        Move to {id}
                    </button>
                ))}
            </div>
            <p className="mt-2 text-sm text-foreground" role="status" aria-live="polite">The example case is in {parent}.</p>
        </div>
    );
}
