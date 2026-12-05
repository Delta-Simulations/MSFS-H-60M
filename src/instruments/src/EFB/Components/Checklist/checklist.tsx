import React from 'react';
import './checklist.scss';
import Box from '@mui/material/Box';
import { Button, ButtonGroup } from '@mui/material';
import { Link } from 'react-router-dom';
import { Outlet, Route, Routes } from 'react-router';
import Stack from '@mui/material/Stack';
import { useSimVar } from '../../../Hooks/simVars';
import { MarkdownChecklist } from '../../../Common/MarkdownChecklist';




export const Checklist = () => {
	return (
		<div className="checklistContiner">
			<Box
				sx={{
					position: 'absolute',
					width: 1040,
					height: 810,
					top: 0,
					left: 0,
				}}
			>
				<h1 style={{ marginTop: 25, marginLeft: 25, color: '#1B93FF' }}>
					Checklist
				</h1>

				<MarkdownChecklist content={'./SourceChecklists/Before_Start.md?raw'} />
			</Box>
		</div>
	);
};
